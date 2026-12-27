/** Designations of one step of the colour scale. */
export type ColorScaleEntry = {
	readonly hex: string;
	/** Nanometres. Negative: the colour is not spectral, the value belongs to its complement. */
	readonly wavelength?: number;
	/** Note of the octave, or the dynamic mark of an achromatic step. */
	readonly note?: string;
	readonly cyrillic?: string;
	readonly latin?: string;
	readonly bengali?: string;
	readonly katakana?: string;
};
