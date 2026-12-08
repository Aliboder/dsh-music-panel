/**
 * AWLRC 逐字解析。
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

export const parseAwlrc = (
    awlrcString: string,
    translationString: string = '',
    options: LyricProcessingOptions = {},
    romanizationString: string = ''
): LyricData => {
    const metadata: LrcMetadata = {};
    const drafts: Array<{ words: Word[]; startTime: number; endTime: number; fullText: string }> = [];

    for (const rawLine of awlrcString.replace(/^﻿/, '').split(/\r?\n/)) {
        const line = rawLine.trim();
        if (!line || parseMetadataLine(line, metadata)) {
            continue;
        }

        const lineMatch = line.match(AWLRC_LINE_REGEX);
        if (!lineMatch) {
            continue;
        }

        const startTime = parseAwlrcTimestamp(lineMatch[1], lineMatch[2]);
        const words: Word[] = [];
        let fullText = '';
        // Cursor repairs the zero-duration and backwards syllable markers KuGou occasionally emits.
        let cursorMs = 0;

        AWLRC_WORD_REGEX.lastIndex = 0;
        let wordMatch: RegExpExecArray | null;
        while ((wordMatch = AWLRC_WORD_REGEX.exec(lineMatch[3])) !== null) {
            const offsetMs = Math.max(parseInt(wordMatch[1], 10), cursorMs);
            const durationMs = Math.max(parseInt(wordMatch[2], 10), 1);

            words.push({
                text: wordMatch[3],
                startTime: startTime + (offsetMs / 1000),
                endTime: startTime + ((offsetMs + durationMs) / 1000)
            });
            cursorMs = offsetMs + durationMs;
            fullText += wordMatch[3];
        }

        if (words.length === 0 || !fullText.trim()) {
            continue;
        }

        drafts.push({ words, startTime, endTime: startTime + (cursorMs / 1000), fullText });
    }

    // Some exports order the credit lines by fraction digits rather than by value (`.79` before `.181`).
    drafts.sort((left, right) => left.startTime - right.startTime);

    // The container's tracks are all stamped by the same LX writer, so they must be read with the
    // same timestamp semantics as the awlrc track or the exact-match alignment below falls apart.
    const startTimes = drafts.map(draft => draft.startTime);
    const translations = resolveAlternateTracks(startTimes, parseAwlrcAlternateTrack(translationString));
    const romanizations = resolveAlternateTracks(startTimes, parseAwlrcAlternateTrack(romanizationString));

    const lines: Line[] = drafts.map((draft, index) => {
        const next = drafts[index + 1];
        // The derived end may overrun the next line when the final syllable is padded.
        const endTime = next ? Math.min(draft.endTime, next.startTime) : draft.endTime;

        return {
            words: draft.words,
            startTime: draft.startTime,
            endTime: Math.max(endTime, draft.startTime),
            fullText: draft.fullText,
            translation: translations[index],
            romanization: romanizations[index]
        };
    });

    return {
        lines: finalizeParsedLyricLines(lines, options),
        title: metadata.title,
        artist: metadata.artist,
        isWordByWord: true
    };
};

