/** Metre of a melody: `count` notes of 1/`unit` in a bar. A beat of ColorNote is a quarter. */
export type ColorMetre = {
	readonly count: number;
	readonly unit: number;
	/** Beats before the first bar line when the melody begins with an incomplete bar. */
	readonly upbeat?: number;
};
