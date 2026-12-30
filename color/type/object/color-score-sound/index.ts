import type { ColorNote } from '$stylist/color/type/object/color-note';
import type { ColorTone } from '$stylist/color/type/object/color-tone';

/** One tone from its beginning to its end; tied notes are one sound. */
export type ColorScoreSound = {
	readonly tone: ColorTone;
	/** Index of the voice it belongs to. */
	readonly voice: number;
	/** Index of the slice in which it begins. */
	readonly slice: number;
	/** Duration in beats with the fermatas. */
	readonly length: number;
	/** The largest number of tones that sound together with it, itself included. */
	readonly crowd: number;
	readonly loudness?: ColorNote['loudness'];
	/** Whether a slur leads into it and out of it. */
	readonly joined: boolean;
	readonly joins: boolean;
	/** Turn in a tremolo: the lowest tone begins, the others answer. */
	readonly turn?: 0 | 1;
};
