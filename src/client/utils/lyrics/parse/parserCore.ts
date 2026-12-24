import { normalizeLrcLineHeads } from '../../../../../folia/src/utils/lyrics/lrcTimestamp';
import { LyricData, Line, Word } from '../../../../shared/types';
import type { TimedLyricFormat } from './formatDetection';
import { annotateLyricLines } from '../render/renderHints';
import { buildTimedWords, estimateLrcLineEndTime } from '../layout/estimatedLineTiming';
import type { LyricProcessingOptions } from '../types';
import { TTMLParser } from '@applemusic-like-lyrics/ttml';
import { DOMParser } from '@xmldom/xmldom';
import { buildLyricDataFromTTMLResult } from './ttmlConversion';
import { parseLRC, parseEnhancedLRC } from '../parsers/lrc';
import { parseYRC, parseQRC } from '../parsers/yrc-qrc';
import { parseVTT, parseTTML } from '../parsers/vtt-ttml';
import { parseKRC } from '../parsers/krc';
import { parseAwlrc } from '../parsers/awlrc';

export { parseLRC, parseEnhancedLRC } from '../parsers/lrc';
export { parseYRC, parseQRC } from '../parsers/yrc-qrc';
export { parseVTT, parseTTML } from '../parsers/vtt-ttml';
export { parseKRC } from '../parsers/krc';
export { parseAwlrc } from '../parsers/awlrc';

export type LyricParseFormat = TimedLyricFormat | 'yrc' | 'qrc' | 'krc' | 'awlrc';

export interface TimedTextEntry {
    startTime: number;
    endTime?: number;
    text: string;
}

export interface DraftWord {
    text: string;
    startTime: number;
    endTime?: number;
}

export interface DraftLine {
    words: DraftWord[];
    startTime: number;
    endTime?: number;
    fullText: string;
}

export interface TimestampMarker {
    time: number;
    index: number;
    endIndex: number;
}

export interface LrcMetadata {
    title?: string;
    artist?: string;
}

export interface ParsedTimedEntriesResult {
    entries: TimedTextEntry[];
    isSorted: boolean;
}

// Minutes have two digits, or three in a track of a hundred minutes and more.
export const GLOBAL_LRC_TIME_REGEX = /\[(\d{2,3}):(\d{2})[.:](\d{2,3})\]/g;
export const GLOBAL_ANGLE_TIME_REGEX = /<(\d{2,3}):(\d{2})[.:](\d{2,3})>/g;
export const LRC_LINE_TIME_REGEX = /^\[(\d{2,3}):(\d{2})[.:](\d{2,3})\]/;
export const LEADING_LRC_TAGS_REGEX = /^((?:\[(?:\d{2,3}):(?:\d{2})[.:](?:\d{2,3})\])+)(.*)$/;
export const LRC_METADATA_REGEX = /^\[(ti|ar):([^\]]*)\]$/i;
// Mirrors LX Music's own `timeExp` (lrc-file-parser): 1..3 colon-separated fields plus a fraction,
// so `[ss.ms]`, `[mm:ss.ms]` and `[hh:mm:ss.ms]` all parse.
export const AWLRC_LINE_REGEX = /^\[(\d{1,3}(?::\d{1,3}){0,2})\.(\d{1,3})\](.*)$/;
// LX normalises KRC's three-field syllable tag down to two fields, but accept the original as well.
export const AWLRC_WORD_REGEX = /<(\d+),(\d+)(?:,\d+)?>([^<]*)/g;
export const INTERLUDE_FULL_TEXT = '......';

export const isInterludeLine = (line: Pick<Line, 'fullText'>): boolean => line.fullText === INTERLUDE_FULL_TEXT;

export const attachInterludes = (lines: Line[]): Line[] => {
    const finalLines: Line[] = [];

    const createInterlude = (start: number, end: number): Line => {
        const duration = end - start;
        const words: Word[] = [];
        const wordDuration = duration / 6;

        for (let index = 0; index < 6; index += 1) {
            words.push({
                text: '.',
                startTime: start + (index * wordDuration),
                endTime: start + ((index + 1) * wordDuration)
            });
        }

        return {
            startTime: start,
            endTime: end,
            fullText: INTERLUDE_FULL_TEXT,
            words
        };
    };

    if (lines.length > 0 && lines[0].startTime > 3) {
        finalLines.push(createInterlude(0.5, lines[0].startTime - 0.5));
    }

    for (let index = 0; index < lines.length; index += 1) {
        const current = lines[index];
        finalLines.push(current);

        const next = lines[index + 1];
        if (next) {
            const gap = next.startTime - current.endTime;
            if (gap > 3) {
                finalLines.push(createInterlude(current.endTime + 0.05, next.startTime - 0.05));
            }
        }
    }

    return finalLines;
};

export const finalizeParsedLyricLines = (
    lines: Line[],
    options: Pick<LyricProcessingOptions, 'includeInterludes'> = {}
): Line[] => {
    const withOptionalInterludes = options.includeInterludes === false
        ? lines
        : attachInterludes(lines);

    return annotateLyricLines(withOptionalInterludes);
};

export const sortByStartTimeIfNeeded = <T extends { startTime: number }>(items: T[], isSorted: boolean): T[] => {
    if (isSorted) {
        return items;
    }

    return [...items].sort((left, right) => left.startTime - right.startTime);
};

export const ALTERNATE_TRACK_MATCH_WINDOW = 1.0;

/** First index whose startTime is >= `time`; `entries` is sorted by startTime. */
export const lowerBoundByStartTime = (entries: TimedTextEntry[], time: number): number => {
    let low = 0;
    let high = entries.length;
    while (low < high) {
        const middle = (low + high) >> 1;
        if (entries[middle].startTime < time) {
            low = middle + 1;
        } else {
            high = middle;
        }
    }
    return low;
};

/**
 * Pairs each lyric line with the translation (or romanization) entry that belongs to it.
 *
 * Every line and every entry is used at most once, and the closest pairs are settled first:
 * all candidate pairs within the ±1s window are ranked by time difference and taken greedily.
 * Exact timestamp matches therefore always win, and a line with no entry of its own no longer
 * borrows its neighbour's — the old nearest-neighbour lookup let one entry serve every line within
 * a second of it, so a line sung right after a translated one showed that translation twice, and
 * two lines starting together (a duet) both got the first line's translation.
 */
export const findTranslationsForSortedStartTimes = (
    startTimes: number[],
    entries: TimedTextEntry[]
): Array<string | undefined> => {
    const translations: Array<string | undefined> = startTimes.map(() => undefined);
    if (startTimes.length === 0 || entries.length === 0) {
        return translations;
    }

    const candidates: Array<{ line: number; entry: number; diff: number }> = [];
    startTimes.forEach((startTime, line) => {
        for (
            let entry = lowerBoundByStartTime(entries, startTime - ALTERNATE_TRACK_MATCH_WINDOW);
            entry < entries.length && entries[entry].startTime < startTime + ALTERNATE_TRACK_MATCH_WINDOW;
            entry += 1
        ) {
            const diff = Math.abs(entries[entry].startTime - startTime);
            if (diff < ALTERNATE_TRACK_MATCH_WINDOW) {
                candidates.push({ line, entry, diff });
            }
        }
    });

    // Ties go to the earlier line, then the earlier entry, so equal timestamps pair up in order.
    candidates.sort((left, right) => left.diff - right.diff || left.line - right.line || left.entry - right.entry);

    const lineTaken = new Array<boolean>(startTimes.length).fill(false);
    const entryTaken = new Array<boolean>(entries.length).fill(false);
    for (const candidate of candidates) {
        if (lineTaken[candidate.line] || entryTaken[candidate.entry]) continue;
        lineTaken[candidate.line] = true;
        entryTaken[candidate.entry] = true;
        translations[candidate.line] = entries[candidate.entry].text;
    }

    return translations;
};

export const parseTimestamp = (minute: string, second: string, fraction: string): number => {
    const min = parseInt(minute, 10);
    const sec = parseInt(second, 10);
    const ms = parseFloat(`0.${fraction}`);
    return min * 60 + sec + ms;
};

export const collectTimestampMarkers = (content: string, pattern: RegExp): TimestampMarker[] => {
    const regex = new RegExp(pattern.source, 'g');

    return Array.from(content.matchAll(regex)).map(match => {
        const index = match.index ?? 0;
        return {
            time: parseTimestamp(match[1], match[2], match[3]),
            index,
            endIndex: index + match[0].length
        };
    });
};

export const parseMetadataLine = (line: string, metadata: LrcMetadata): boolean => {
    const match = line.match(LRC_METADATA_REGEX);
    if (!match) {
        return false;
    }

    const key = match[1].toLowerCase();
    const value = match[2].trim();

    if (key === 'ti' && value) {
        metadata.title = value;
    } else if (key === 'ar' && value) {
        metadata.artist = value;
    }

    return true;
};

export const maybeBuildPreciseLineDraft = (
    content: string,
    pattern: RegExp,
    enabled: boolean
): DraftLine | null => {
    if (!enabled) {
        return null;
    }

    const markers = collectTimestampMarkers(content, pattern);
    return buildPreciseLineDraft(content, markers);
};

export const buildPreciseLineDraft = (content: string, markers: TimestampMarker[]): DraftLine | null => {
    if (markers.length < 2) {
        return null;
    }

    const words: DraftWord[] = [];
    let fullText = '';

    for (let index = 0; index < markers.length - 1; index += 1) {
        const current = markers[index];
        const next = markers[index + 1];
        const segment = content.slice(current.endIndex, next.index).replace(/\r/g, '');

        fullText += segment;
        if (!segment.trim()) {
            continue;
        }

        words.push({
            text: segment,
            startTime: current.time,
            endTime: next.time
        });
    }

    const trailingText = content.slice(markers[markers.length - 1].endIndex).replace(/\r/g, '');
    fullText += trailingText;

    if (trailingText.trim()) {
        words.push({
            text: trailingText,
            startTime: markers[markers.length - 1].time
        });
    }

    if (!fullText.trim()) {
        return null;
    }

    return {
        words,
        startTime: words[0]?.startTime ?? markers[0].time,
        endTime: words[words.length - 1]?.endTime,
        fullText
    };
};

export const parseSimpleTimedTextEntry = (line: string): TimedTextEntry | null => {
    const match = line.match(LEADING_LRC_TAGS_REGEX);
    if (!match) {
        return null;
    }

    const firstTag = match[1].match(LRC_LINE_TIME_REGEX);
    if (!firstTag) {
        return null;
    }

    const text = match[2].trim();
    if (!text) {
        return null;
    }

    return {
        startTime: parseTimestamp(firstTag[1], firstTag[2], firstTag[3]),
        text
    };
};

export const parseTimedTextEntries = (content: string): ParsedTimedEntriesResult => {
    const metadata: LrcMetadata = {};
    const entries: TimedTextEntry[] = [];
    let isSorted = true;
    let lastStartTime = Number.NEGATIVE_INFINITY;

    const rawLines = content.replace(/^\uFEFF/, '').split(/\r?\n/);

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
        const bracketDraft = angleDraft
            ? null
            : maybeBuildPreciseLineDraft(
                line,
                GLOBAL_LRC_TIME_REGEX,
                line.indexOf('[', 1) !== -1
            );
        const entry = angleDraft
            ? {
                startTime: angleDraft.startTime,
                endTime: angleDraft.endTime,
                text: angleDraft.fullText
            }
            : bracketDraft
                ? {
                    startTime: bracketDraft.startTime,
                    endTime: bracketDraft.endTime,
                    text: bracketDraft.fullText
                }
                : parseSimpleTimedTextEntry(line);

        if (!entry || entry.text.length === 0) {
            continue;
        }

        if (entry.startTime < lastStartTime) {
            isSorted = false;
        }
        lastStartTime = entry.startTime;
        entries.push(entry);
    }

    return {
        entries: sortByStartTimeIfNeeded(entries, isSorted),
        isSorted
    };
};

export const parseLyricsByFormat = (
    format: LyricParseFormat,
    content: string,
    translation: string = '',
    options: LyricProcessingOptions = {},
    romanization: string = ''
): LyricData => {
    switch (format) {
        case 'yrc':
            return parseYRC(content, translation, options, romanization);
        case 'qrc':
            return parseQRC(content, translation, options, romanization);
        case 'krc':
            return parseKRC(content, translation, options, romanization);
        case 'awlrc':
            return parseAwlrc(content, translation, options, romanization);
        case 'enhanced-lrc':
            return parseEnhancedLRC(content, translation, options, romanization);
        case 'vtt':
            return parseVTT(content, translation, options, romanization);
        case 'ttml':
            return parseTTML(content, translation, options, romanization);
        case 'lrc':
        default:
            return parseLRC(content, translation, options, romanization);
    }
};

