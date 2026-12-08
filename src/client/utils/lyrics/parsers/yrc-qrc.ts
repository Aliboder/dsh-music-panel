/**
 * YRC / QRC 逐字解析。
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

export const parseYRC = (
    yrcString: string,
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
    const translationEntries = parseTimedTextEntries(translationString).entries;
    const romanizationEntries = parseTimedTextEntries(romanizationString).entries;
    const rawLines = yrcString.replace(/^\uFEFF/, '').split(/\r?\n/);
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

        const wordRegex = /\((\d+),(\d+),(\d+)\)([^\(]*)/g;
        let wordMatch: RegExpExecArray | null;

        while ((wordMatch = wordRegex.exec(rest)) !== null) {
            const wordStartMs = parseInt(wordMatch[1], 10);
            const wordDurationMs = parseInt(wordMatch[2], 10);
            const text = wordMatch[4];

            words.push({
                text,
                startTime: wordStartMs / 1000,
                endTime: (wordStartMs + wordDurationMs) / 1000
            });
            fullText += text;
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
    const translations = findTranslationsForSortedStartTimes(
        sortedRawLines.map(line => line.startTime),
        translationEntries
    );
    const romanizations = findTranslationsForSortedStartTimes(
        sortedRawLines.map(line => line.startTime),
        romanizationEntries
    );
    const lines: Line[] = sortedRawLines.map((line, index) => ({
        ...line,
        translation: translations[index],
        romanization: romanizations[index]
    }));

    return { lines: finalizeParsedLyricLines(lines, options), isWordByWord: true };
};

export const parseQRC = (
    qrcString: string,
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
    const parseQrcTrackEntries = (track: string): TimedTextEntry[] => {
        if (!track.trim()) return [];

        const qrcLines = parseQRC(track).lines;
        if (qrcLines.length > 0) {
            return qrcLines.map(line => ({ startTime: line.startTime, text: line.fullText }));
        }

        return parseTimedTextEntries(track).entries;
    };
    const translationEntries = parseQrcTrackEntries(translationString);
    const romanizationEntries = parseQrcTrackEntries(romanizationString);
    const rawLines = qrcString.replace(/^\uFEFF/, '').split(/\r?\n/);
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
        const tagRegex = /\((\d+),(\d+)(?:,\d+)?\)/g;
        const tags: Array<{ startMs: number; durationMs: number; tagStart: number; tagEnd: number; }> = [];
        let tagMatch: RegExpExecArray | null;

        while ((tagMatch = tagRegex.exec(rest)) !== null) {
            tags.push({
                startMs: parseInt(tagMatch[1], 10),
                durationMs: parseInt(tagMatch[2], 10),
                tagStart: tagMatch.index,
                tagEnd: tagMatch.index + tagMatch[0].length,
            });
        }

        if (tags.length === 0) {
            continue;
        }

        const textChunks: string[] = [];
        let cursor = 0;
        for (const tag of tags) {
            textChunks.push(rest.slice(cursor, tag.tagStart));
            cursor = tag.tagEnd;
        }
        textChunks.push(rest.slice(cursor));

        const prefersLeadingText = textChunks[0].trim().length > 0 && textChunks[textChunks.length - 1].trim().length === 0;
        const prefersTrailingText = textChunks[0].trim().length === 0 && textChunks[textChunks.length - 1].trim().length > 0;

        for (let index = 0; index < tags.length; index += 1) {
            const tag = tags[index];
            const leadingText = textChunks[index] ?? '';
            const trailingText = textChunks[index + 1] ?? '';
            let text = '';

            if (prefersLeadingText) {
                text = leadingText;
            } else if (prefersTrailingText) {
                text = trailingText;
            } else if (trailingText.trim().length > 0 && leadingText.trim().length === 0) {
                text = trailingText;
            } else if (leadingText.trim().length > 0 && trailingText.trim().length === 0) {
                text = leadingText;
            } else {
                text = trailingText.length >= leadingText.length ? trailingText : leadingText;
            }

            if (!text) {
                continue;
            }

            words.push({
                text,
                startTime: tag.startMs / 1000,
                endTime: (tag.startMs + tag.durationMs) / 1000
            });
            fullText += text;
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
    const translations = findTranslationsForSortedStartTimes(
        sortedRawLines.map(line => line.startTime),
        translationEntries
    );
    const romanizations = findTranslationsForSortedStartTimes(
        sortedRawLines.map(line => line.startTime),
        romanizationEntries
    );
    const lines: Line[] = sortedRawLines.map((line, index) => ({
        ...line,
        translation: translations[index],
        romanization: romanizations[index]
    }));

    return { lines: finalizeParsedLyricLines(lines, options), isWordByWord: true };
};

const parseVttTimestamp = (value: string): number => {
    const normalized = value.trim();
    const parts = normalized.split(':');

    let hours = 0;
    let minutes = 0;
    let seconds = 0;

    if (parts.length === 3) {
        hours = parseInt(parts[0], 10);
        minutes = parseInt(parts[1], 10);
        seconds = parseFloat(parts[2]);
    } else if (parts.length === 2) {
        minutes = parseInt(parts[0], 10);
        seconds = parseFloat(parts[1]);
    } else {
        seconds = parseFloat(parts[0]);
    }

    return (hours * 3600) + (minutes * 60) + seconds;
};

const stripVttCueText = (text: string): string => {
    return text
        .replace(/<[^>]+>/g, '')
        .replace(/&nbsp;/g, ' ')
        .replace(/&amp;/g, '&')
        .replace(/&lt;/g, '<')
        .replace(/&gt;/g, '>')
        .replace(/\s+/g, ' ')
        .trim();
};

const parseVTTEntries = (vttString: string): TimedTextEntry[] => {
    const normalized = vttString.replace(/^\uFEFF/, '').replace(/\r\n/g, '\n').trim();
    if (!normalized) {
        return [];
    }

    const blocks = normalized.split(/\n{2,}/);
    const entries: TimedTextEntry[] = [];
    const timingLineRegex = /^((?:\d{2}:)?\d{2}:\d{2}\.\d{3})\s*-->\s*((?:\d{2}:)?\d{2}:\d{2}\.\d{3})(?:\s+.*)?$/;

    for (const block of blocks) {
        const lines = block
            .split('\n')
            .map(line => line.trim())
            .filter(Boolean);

        if (lines.length === 0 || lines[0] === 'WEBVTT' || lines[0].startsWith('NOTE') || lines[0] === 'STYLE' || lines[0] === 'REGION') {
            continue;
        }

        const timingLineIndex = lines.findIndex(line => timingLineRegex.test(line));
        if (timingLineIndex === -1) {
            continue;
        }

        const timingMatch = lines[timingLineIndex].match(timingLineRegex);
        if (!timingMatch) {
            continue;
        }

        const text = stripVttCueText(lines.slice(timingLineIndex + 1).join(' '));
        if (!text) {
            continue;
        }

        entries.push({
            startTime: parseVttTimestamp(timingMatch[1]),
            endTime: parseVttTimestamp(timingMatch[2]),
            text
        });
    }

    return entries.sort((left, right) => left.startTime - right.startTime);
};

