/**
 * VTT 与 TTML 解析。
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

export const parseVTT = (
    vttString: string,
    translationString: string = '',
    options: LyricProcessingOptions = {},
    romanizationString: string = ''
): LyricData => {
    const entries = parseVTTEntries(vttString);
    const translationEntries = parseVTTEntries(translationString);
    const romanizationEntries = parseVTTEntries(romanizationString);
    const translations = findTranslationsForSortedStartTimes(
        entries.map(entry => entry.startTime),
        translationEntries
    );
    const romanizations = findTranslationsForSortedStartTimes(
        entries.map(entry => entry.startTime),
        romanizationEntries
    );
    const lines: Line[] = [];

    for (let index = 0; index < entries.length; index += 1) {
        const current = entries[index];
        const next = entries[index + 1];
        const fallbackEndTime = next ? next.startTime : current.startTime + 5;
        const endTime = Math.max(current.endTime || fallbackEndTime, current.startTime + 0.1);

        lines.push({
            words: buildTimedWords(current.text, current.startTime, endTime),
            startTime: current.startTime,
            endTime,
            fullText: current.text,
            translation: translations[index],
            romanization: romanizations[index]
        });
    }

    return { lines: finalizeParsedLyricLines(lines, options), isWordByWord: false };
};

const ITUNES_TTML_NAMESPACE = 'http://music.apple.com/lyric-ttml-internal';

type XmlDomElement = NonNullable<ReturnType<InstanceType<typeof DOMParser>['parseFromString']>['documentElement']>;

const getLocalName = (node: { localName?: string | null; nodeName: string; }): string =>
    node.localName || node.nodeName.split(':').pop() || '';

// The AMLL parser silently drops every <p> without an `itunes:key`. AMLL TTML Tool and the store's
// own lyric TTML always write one, but TTML from other tools (LRC converters and the like) usually does not, and
// such a file would parse to zero lines. Give unkeyed lines a unique key before AMLL reads them.
const ensureTtmlLineKeys = (documentElement: XmlDomElement | null): void => {
    if (!documentElement) return;
    const lines = Array.from(documentElement.getElementsByTagName('*'))
        .filter(element => getLocalName(element) === 'p');
    // Same lookup as AMLL's getAttr: any attribute whose local name is `key`.
    const readKey = (element: XmlDomElement) => Array.from(element.attributes)
        .find(attribute => getLocalName(attribute) === 'key')?.value;
    const usedKeys = new Set(lines.map(readKey).filter((key): key is string => Boolean(key)));
    let nextIndex = 1;
    lines.forEach((line) => {
        if (readKey(line)) return;
        while (usedKeys.has(`L${nextIndex}`)) nextIndex += 1;
        const key = `L${nextIndex}`;
        usedKeys.add(key);
        line.setAttributeNS(ITUNES_TTML_NAMESPACE, 'itunes:key', key);
    });
};

const ttmlDomParser = {
    parseFromString: (source: string, mimeType: string) => {
        const document = new DOMParser().parseFromString(source, mimeType as 'application/xml');
        ensureTtmlLineKeys(document.documentElement);
        return document;
    },
};

export const parseTTML = (
    ttmlString: string,
    _translationString: string = '',
    options: LyricProcessingOptions = {},
    _romanizationString: string = ''
): LyricData => {
    const ttmlResult = TTMLParser.parse(ttmlString.replace(/^\uFEFF/, ''), {
        domParser: ttmlDomParser as unknown as globalThis.DOMParser,
    });
    const parsed = buildLyricDataFromTTMLResult(ttmlResult, buildTimedWords);
    const adapted = {
        ...parsed,
        lines: finalizeParsedLyricLines(parsed.lines, options),
    };

    console.log('[TTML] Adapted lyric data for visualizers:', { lineCount: adapted.lines.length });

    return adapted;
};

