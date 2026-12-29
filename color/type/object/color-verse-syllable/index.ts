/** Syllable of a verse line: its place and length in beats and its colours. */
export type ColorVerseSyllable = {
	readonly label: string;
	readonly start: number;
	readonly beats: number;
	readonly stressed: boolean;
	readonly hex: string;
	/** Readable colour of text on `hex`. */
	readonly ink: string;
};
