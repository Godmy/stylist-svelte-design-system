import type { ColorTone } from '$stylist/color/type/object/color-tone';

/** Tone with a duration; without a tone it is a rest, shown black. */
export type ColorNote = {
	readonly tone?: ColorTone;
	/** Other tones that sound together with it. */
	readonly chord?: readonly ColorTone[];
	readonly beats: number;
	/** Quiet or very loud; ordinary when omitted. */
	readonly loudness?: 'p' | 'ff';
	/** Syllable the note was made from. */
	readonly lyric?: string;
	/** Goes on into the next note under one slur; both may share a syllable. */
	readonly slurred?: boolean;
};
