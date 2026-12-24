import { normalizeLrcLineHeads } from '../../../../../folia/src/utils/lyrics/lrcTimestamp';
/**
 * LRC 与增强 LRC 解析。
 */
import { LyricData, Line, Word } from '../../../../shared/types';
import type { TimedLyricFormat } from '../parse/formatDetection';
import { annotateLyricLines } from '../render/renderHints';
import { buildTimedWords, estimateLrcLineEndTime } from '../layout/estimatedLineTiming';
import type { LyricProcessingOptions } from '../types';
import { TTMLParser } from '@applemusic-like-lyrics/ttml';
import { DOMParser } from '@xmldom/xmldom';
import { buildLyricDataFromTTMLResult } from '../parse/ttmlConversion';
import { LyricParseFormat, TimedTextEntry, DraftWord, DraftLine, TimestampMarker, LrcMetadata, ParsedTimedEntriesResult, GLOBAL_LRC_TIME_REGEX, GLOBAL_ANGLE_TIME_REGEX, LRC_LINE_TIME_REGEX, LEADING_LRC_TAGS_REGEX, LRC_METADATA_REGEX, AWLRC_LINE_REGEX, AWLRC_WORD_REGEX, INTERLUDE_FULL_TEXT, isInterludeLine, attachInterludes, finalizeParsedLyricLines, sortByStartTimeIfNeeded, ALTERNATE_TRACK_MATCH_WINDOW, lowerBoundByStartTime, findTranslationsForSortedStartTimes, parseTimestamp, collectTimestampMarkers, parseMetadataLine, maybeBuildPreciseLineDraft, buildPreciseLineDraft, parseSimpleTimedTextEntry, parseTimedTextEntries } from '../parse/parserCore'

export const parseLRC = (
    lrcString: string,
    translationString: string = '',
    options: LyricProcessingOptions = {},
    romanizationString: string = ''
): LyricData => {
    const lines: Line[] = [];
    const rawEntries: TimedTextEntry[] = [];
    let rawEntriesSorted = true;
    let lastStartTime = Number.NEGATIVE_INFINITY;

    for (const rawLine of lrcString.replace(/^\uFEFF/, '').split(/\r?\n/)) {
        const entry = parseSimpleTimedTextEntry(normalizeLrcLineHeads(rawLine));
        if (!entry || entry.text.length === 0) {
            continue;
        }

        if (entry.startTime < lastStartTime) {
            rawEntriesSorted = false;
        }
        lastStartTime = entry.startTime;
        rawEntries.push(entry);
    }

    const sortedRawEntries = sortByStartTimeIfNeeded(rawEntries, rawEntriesSorted);
    const transEntries = parseTimedTextEntries(translationString).entries;
    const romanizationEntries = parseTimedTextEntries(romanizationString).entries;
    const translations = findTranslationsForSortedStartTimes(
        sortedRawEntries.map(entry => entry.startTime),
        transEntries
    );
    const romanizations = findTranslationsForSortedStartTimes(
        sortedRawEntries.map(entry => entry.startTime),
        romanizationEntries
    );

    for (let index = 0; index < sortedRawEntries.length; index += 1) {
        const current = sortedRawEntries[index];
        const next = sortedRawEntries[index + 1];
        const translation = translations[index];

        const endTime = estimateLrcLineEndTime(current.text, current.startTime, next?.startTime);
        lines.push({
            words: buildTimedWords(current.text, current.startTime, endTime),
            startTime: current.startTime,
            endTime,
            fullText: current.text,
            translation,
            romanization: romanizations[index]
        });
    }

    return { lines: finalizeParsedLyricLines(lines, options), isWordByWord: false };
};


export const parseEnhancedLRC = (
    lrcString: string,
    translationString: string = '',
    options: LyricProcessingOptions = {},
    romanizationString: string = ''
): LyricData => {
    const metadata: LrcMetadata = {};
    const drafts: DraftLine[] = [];
    const translationEntries = parseTimedTextEntries(translationString).entries;
    const romanizationEntries = parseTimedTextEntries(romanizationString).entries;
    const rawLines = lrcString.replace(/^\uFEFF/, '').split(/\r?\n/);
    let isSorted = true;
    let lastStartTime = Number.NEGATIVE_INFINITY;

    for (const rawLine of rawLines) {
        const line = normalizeLrcLineHeads(rawLine.trim());
        if (!line) {
            continue;
        }

        if (parseMetadataLine(line, metadata)) {
            continue;
        }

        const lineTagMatch = line.match(LRC_LINE_TIME_REGEX);
        const body = lineTagMatch ? line.slice(lineTagMatch[0].length) : line;
        const angleDraft = maybeBuildPreciseLineDraft(body, GLOBAL_ANGLE_TIME_REGEX, body.includes('<'));
        if (angleDraft) {
            if (angleDraft.startTime < lastStartTime) {
                isSorted = false;
            }
            lastStartTime = angleDraft.startTime;
            drafts.push(angleDraft);
            continue;
        }

        const bracketDraft = maybeBuildPreciseLineDraft(line, GLOBAL_LRC_TIME_REGEX, line.indexOf('[', 1) !== -1);
        if (bracketDraft) {
            if (bracketDraft.startTime < lastStartTime) {
                isSorted = false;
            }
            lastStartTime = bracketDraft.startTime;
            drafts.push(bracketDraft);
            continue;
        }

        const simpleEntry = parseSimpleTimedTextEntry(line);
        if (simpleEntry) {
            if (simpleEntry.startTime < lastStartTime) {
                isSorted = false;
            }
            lastStartTime = simpleEntry.startTime;
            drafts.push({
                words: [],
                startTime: simpleEntry.startTime,
                fullText: simpleEntry.text
            });
        }
    }

    const sortedDrafts = sortByStartTimeIfNeeded(drafts, isSorted);
    const translations = findTranslationsForSortedStartTimes(
        sortedDrafts.map(draft => draft.startTime),
        translationEntries
    );
    const romanizations = findTranslationsForSortedStartTimes(
        sortedDrafts.map(draft => draft.startTime),
        romanizationEntries
    );

    const lines: Line[] = sortedDrafts.map((draft, index) => {
        let lineEndTime = Math.max(draft.endTime ?? sortedDrafts[index + 1]?.startTime ?? (draft.startTime + 5), draft.startTime + 0.001);

        const words = draft.words.length > 0
            ? draft.words.map((word, wordIndex) => {
                const nextWordStart = draft.words[wordIndex + 1]?.startTime;
                const fallbackEnd = nextWordStart ?? lineEndTime;
                const endTime = Math.max(word.endTime ?? fallbackEnd, word.startTime + 0.001);
                return {
                    text: word.text,
                    startTime: word.startTime,
                    endTime
                };
            })
            : buildTimedWords(draft.fullText, draft.startTime, lineEndTime);

        if (words.length > 0) {
            lineEndTime = Math.max(lineEndTime, words[words.length - 1].endTime);
        }

        return {
            words,
            startTime: draft.startTime,
            endTime: lineEndTime,
            fullText: draft.fullText,
            translation: translations[index],
            romanization: romanizations[index]
        };
    });

    return {
        lines: finalizeParsedLyricLines(lines, options),
        title: metadata.title,
        artist: metadata.artist,
        // Enhanced LRC may mix timed and plain lines; any line that carried its own word
        // timestamps makes the file word-timed. Plain lines got evenly spread placeholder words.
        isWordByWord: sortedDrafts.some(draft => draft.words.length > 0),
    };
};

/**
 * Parses Kugou KRC lyric format.
 * KRC is structured similar to QRC/YRC but uses angle brackets (<...>) for word tags
 * and relative millisecond offsets instead of absolute timestamps.
 */
