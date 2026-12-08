/**
 * KRC 逐字解析。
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

export const parseKRC = (
    krcString: string,
    translationString: string = '',
    options: LyricProcessingOptions = {},
    romanizationString: string = ''
): LyricData => {
    const rawLinesData: Array<{
        words: Word[];
        startTime: number;
        endTime: number;
        fullText: string;
    }> = [];

    // Decode [language:...] tag from the KRC string itself if available
    let embeddedTranslations: string[] = [];
    let embeddedRomanizations: string[] = [];
    const langMatch = krcString.match(/\[language:([^\]]*)\]/);
    if (langMatch) {
        try {
            let cleanB64 = langMatch[1].trim();
            while (cleanB64.length % 4 !== 0) {
                cleanB64 += '=';
            }
            const decoded = typeof Buffer !== 'undefined'
                ? Buffer.from(cleanB64, 'base64').toString('utf8')
                : new TextDecoder('utf-8').decode(Uint8Array.from(atob(cleanB64), c => c.charCodeAt(0)));
            const obj = JSON.parse(decoded);
            const readEmbeddedTrack = (type: number): string[] => {
                const track = obj.content?.find((item: any) => item.type === type);
                if (!track || !Array.isArray(track.lyricContent)) return [];
                return track.lyricContent.map((lines: any) => {
                    if (Array.isArray(lines)) {
                        return lines.join('').trim();
                    }
                    return String(lines).trim();
                });
            };
            embeddedRomanizations = readEmbeddedTrack(0);
            embeddedTranslations = readEmbeddedTrack(1);
        } catch (err) {
            console.error('[Kugou KRC] Failed to decode/parse language tag:', err);
        }
    }

    const translationEntries = parseTimedTextEntries(translationString).entries;
    const romanizationEntries = parseTimedTextEntries(romanizationString).entries;
    const rawLines = krcString.replace(/^\uFEFF/, '').split(/\r?\n/);
    let isSorted = true;
    let lastStartTime = Number.NEGATIVE_INFINITY;

    for (const rawLine of rawLines) {
        const lineMatch = rawLine.match(/^\[(\d+),(\d+)\](.*)/);
        if (!lineMatch) {
            continue;
        }

        const lineStartTimeMs = parseInt(lineMatch[1], 10);
        const lineDurationMs = parseInt(lineMatch[2], 10);
        const rest = lineMatch[3];
        const lineStartTime = lineStartTimeMs / 1000;
        const lineEndTime = (lineStartTimeMs + lineDurationMs) / 1000;

        const words: Word[] = [];
        let fullText = '';

        const wordRegex = /\<(\d+),(\d+)(?:,\d+)?\>([^\<]*)/g;
        let wordMatch: RegExpExecArray | null;

        while ((wordMatch = wordRegex.exec(rest)) !== null) {
            const wordStartOffsetMs = parseInt(wordMatch[1], 10);
            const wordDurationMs = parseInt(wordMatch[2], 10);
            const text = wordMatch[3];

            // Note: KRC word start offset is relative to the line start time.
            const wordStartMs = lineStartTimeMs + wordStartOffsetMs;

            words.push({
                text,
                startTime: wordStartMs / 1000,
                endTime: (wordStartMs + wordDurationMs) / 1000
            });
            fullText += text;
        }

        // If no word tags but text is present, build timed words
        const trimmedRest = rest.trim();
        if (words.length === 0 && trimmedRest.length > 0 && !trimmedRest.startsWith('[') && !trimmedRest.startsWith('<')) {
            words.push(...buildTimedWords(trimmedRest, lineStartTime, lineEndTime));
            fullText = trimmedRest;
        }

        if (words.length > 0) {
            if (lineStartTime < lastStartTime) {
                isSorted = false;
            }
            lastStartTime = lineStartTime;
            rawLinesData.push({
                words,
                startTime: lineStartTime,
                endTime: lineEndTime,
                fullText
            });
        }
    }

    const sortedRawLines = sortByStartTimeIfNeeded(rawLinesData, isSorted);
    const lines: Line[] = sortedRawLines.map((line, index) => {
        let translation = embeddedTranslations[index] || undefined;
        let romanization = embeddedRomanizations[index] || undefined;
        if (!translation && translationEntries.length > 0) {
            const externalTrans = findTranslationsForSortedStartTimes([line.startTime], translationEntries);
            translation = externalTrans[0] || undefined;
        }
        if (!romanization && romanizationEntries.length > 0) {
            const externalRomanization = findTranslationsForSortedStartTimes([line.startTime], romanizationEntries);
            romanization = externalRomanization[0] || undefined;
        }
        return {
            ...line,
            translation,
            romanization
        };
    });

    return { lines: finalizeParsedLyricLines(lines, options), isWordByWord: true };
};

/**
 * Converts an awlrc line head to seconds.
 *
 * LX Music builds these stamps as `${mm}:${ss}.${ms}` where `ms` is the raw `time % 1000` remainder,
 * and its KuGou and Migu adapters emit it without zero padding (only the QQ adapter pads to three
 * digits). So the fraction is a verbatim millisecond count, not a decimal fraction: `[02:43.97]` is
 * 43s 97ms, not 43s 970ms. Reading it as an LRC centisecond fraction shifts those lines by up to
 * 900ms and pushes them past the following line.
 */
const parseAwlrcTimestamp = (fields: string, fraction: string): number => {
    const parts = fields.split(':').map(part => parseInt(part, 10));
    while (parts.length < 3) {
        parts.unshift(0);
    }

    const [hours, minutes, seconds] = parts;
    return (hours * 3600) + (minutes * 60) + seconds + (parseInt(fraction, 10) / 1000);
};

/** Reads a plain (non word-by-word) container track using awlrc timestamp semantics. */
const parseAwlrcAlternateTrack = (content: string): TimedTextEntry[] => {
    const entries: TimedTextEntry[] = [];

    for (const rawLine of content.replace(/^﻿/, '').split(/\r?\n/)) {
        const match = rawLine.trim().match(AWLRC_LINE_REGEX);
        const text = match?.[3]?.trim();
        if (!match || !text) {
            continue;
        }

        entries.push({ startTime: parseAwlrcTimestamp(match[1], match[2]), text });
    }

    return entries;
};

/**
 * Resolves an alternate track against line start times.
 *
 * KuGou's container tracks are timestamp-identical to the awlrc track, so a single exact hit proves
 * the track is timestamp-keyed; from there every lookup stays exact. A line with no exact counterpart
 * genuinely has no alternate text (title and composer credits are blank rows in those tracks), and
 * falling back to the ±1s nearest-neighbour match there would hand it the next line's translation.
 * Only a track with zero exact hits — a differently-timed source — uses the nearest-neighbour match.
 */
const resolveAlternateTracks = (
    startTimes: number[],
    entries: TimedTextEntry[]
): Array<string | undefined> => {
    if (entries.length === 0) {
        return startTimes.map(() => undefined);
    }

    const exactByMs = new Map<number, string>();
    for (const entry of entries) {
        const key = Math.round(entry.startTime * 1000);
        if (!exactByMs.has(key)) {
            exactByMs.set(key, entry.text);
        }
    }

    const exact = startTimes.map(startTime => exactByMs.get(Math.round(startTime * 1000)));
    if (exact.some(text => text !== undefined)) {
        return exact;
    }

    return findTranslationsForSortedStartTimes(startTimes, entries);
};

/**
 * Parses the word-by-word track of a KuGou/LX `[awlrc:...]` container.
 * Unlike KRC, the line head carries only a start timestamp — the line end is derived from the last
 * syllable, whose `<offsetMs,durationMs>` marker is relative to the line start.
 */
