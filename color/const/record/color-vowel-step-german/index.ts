import type { ColorScaleStep } from '$stylist/color/type/alias/color-scale-step';

/** German vowels that differ from the common Latin ones, read from Heine's poem in frame 101. */
export const COLOR_VOWEL_STEP_GERMAN: Readonly<Record<string, ColorScaleStep>> = {
	e: 'green',
	ä: 'green',
	ö: 'pink',
	ü: 'violet',
	y: 'violet',
	ei: 'yellow',
	ey: 'yellow',
	ai: 'yellow',
	ie: 'sky'
};
