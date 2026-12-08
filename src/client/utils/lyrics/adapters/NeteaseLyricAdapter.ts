import { LyricData } from '../../../../shared/types';
import { LyricAdapter } from '../parse/LyricAdapter';
import { processNeteaseLyrics } from '../parse/neteaseProcessing';
import { LyricProcessingOptions, RawNeteaseLyric } from '../types';

export class NeteaseLyricAdapter implements LyricAdapter<RawNeteaseLyric> {
    async parse(source: RawNeteaseLyric, options: LyricProcessingOptions = {}): Promise<LyricData | null> {
        return (await processNeteaseLyrics(source, options)).lyrics;
    }
}
