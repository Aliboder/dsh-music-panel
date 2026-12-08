import { INSTRUMENTAL_MARKER, matchUnderArtist, withTimeout } from './autoMatchBestLyric.match';
export type { AutoMatchBestLyricMatch, AutoMatchBestLyricOptions, AutoMatchBestLyricPureMusic, AutoMatchBestLyricResult, AutoMatchProviderCandidate } from './autoMatchBestLyric.match';

const INSTRUMENTAL_MARKER = /instrumental|\binst\b|off\s*vocal|karaoke|伴奏|カラオケ|インスト/iu;

// A song's provider may name the artist differently from the lyric sources, which then find
// nothing; `options.alternateArtist` gives the search one more go under the other name.
export async function autoMatchBestLyric(
    title: string,
    artist: string,
    durationMs: number,
    options: AutoMatchBestLyricOptions = {}
): Promise<AutoMatchBestLyricResult> {
    const match = await matchUnderArtist(title, artist, durationMs, options);
    // The song's own word timing is not final while the source asked first may still list the
    // song under its original name (a title in Latin letters, say).
    const ownWordsAfterAsking = match !== null && !match.isPureMusic
        && match.source === options.providerCandidate?.providerId
        && getOnlineMusicProvider(match.source)?.lyrics?.prefersOwnWordByWord === true
        && asksBeforeOwnWordTiming(match.source, options.preferredSource);
    if (match && (match.isPureMusic || match.lyrics.isWordByWord) && !ownWordsAfterAsking) return match;
    // The alias comes from the song's own provider, not the active Omni one: the caller asks it,
    // since a platform that is not a lyric source has no providerCandidate here.
    if (options.searchAlias) {
        const alias = await withTimeout(options.searchAlias().catch(() => null), 10000, 'Song alias', null);
        // An original name leaves the bracketed part out, and that may be what said the song is the
        // backing track: the match score keeps such markers apart, the alias would lose them.
        const dropsInstrumental = alias !== null && INSTRUMENTAL_MARKER.test(title) && !INSTRUMENTAL_MARKER.test(alias.title);
        if (alias && alias.title !== title && !dropsInstrumental) {
            console.log(`[autoMatchBestLyric] Searching again as "${alias.title}" by "${alias.artist}"`);
            const result = await matchUnderArtist(alias.title, alias.artist, durationMs, { ...options, album: alias.album || options.album });
            if (result && (!match || (!result.isPureMusic && result.lyrics.isWordByWord))) return result;
        }
    }
    if (match || !options.alternateArtist) return match;
    const alternate = await withTimeout(
        options.alternateArtist().catch(() => null),
        PROVIDER_SEARCH_TIMEOUT_MS,
        'Alternate artist name',
        null
    );
    if (!alternate || alternate === artist) return null;
    console.log(`[autoMatchBestLyric] Searching again with the artist as "${alternate}"`);
    return matchUnderArtist(title, alternate, durationMs, options);
}
