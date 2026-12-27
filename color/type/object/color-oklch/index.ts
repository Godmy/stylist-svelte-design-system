/** Colour by perceived lightness (0–1), chroma and hue in degrees (OKLCH). */
export type ColorOklch = {
	readonly lightness: number;
	readonly chroma: number;
	readonly hue: number;
};
