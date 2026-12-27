/** Line of a text over the colours of the line it translates. */
export type ColorPaintedLine = {
	readonly original: string;
	readonly text: string;
	readonly blocks: readonly {
		readonly hex: string;
		readonly beats: number;
		readonly stressed: boolean;
	}[];
};
