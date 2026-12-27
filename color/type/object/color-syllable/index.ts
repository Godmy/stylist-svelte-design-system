import type { ColorScaleStep } from '$stylist/color/type/alias/color-scale-step';

/** Piece of a text: a syllable around its vowel, or other characters without a colour. */
export type ColorSyllable = {
	readonly before: string;
	readonly vowel: string;
	readonly after: string;
	readonly step?: ColorScaleStep;
	readonly stressed: boolean;
	/** Known to be unstressed: the stress of the word is marked on another vowel. */
	readonly weak: boolean;
};
