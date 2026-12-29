/** Stretch of a score in which the same notes sound in every voice. */
export type ColorScoreSlice = {
	/** Beats before it as written. */
	readonly start: number;
	readonly beats: number;
	/** Beats before it as played: fermatas make this time longer. */
	readonly time: number;
	readonly length: number;
	/** Index of the sounding note in every voice, -1 in a voice that has ended. */
	readonly notes: readonly number[];
};
