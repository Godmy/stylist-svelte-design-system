import type { ColorScaleStep } from '$stylist/color/type/alias/color-scale-step';

/**
 * Warm and cold octaves: the colour of every note in the great, the first and the third octave,
 * that is 2, 4 and 6 in scientific numbering. Measured on table 24a of "Prometheus".
 */
export const COLOR_OCTAVE_WARMTH: Readonly<
	Record<ColorScaleStep, readonly [string, string, string]>
> = {
	scarlet: ['#d7222a', '#ee1941', '#ed1164'],
	orange: ['#f16523', '#f47922', '#f7941d'],
	yellow: ['#fba61c', '#feb811', '#ffd003'],
	'yellow-green': ['#ffe300', '#fff100', '#ece811'],
	'warm-green': ['#d1d127', '#d9e035', '#b5d334'],
	green: ['#83af40', '#67bd45', '#02ad4c'],
	emerald: ['#00a770', '#29bdb3', '#00b4b3'],
	sky: ['#0095da', '#00adee', '#009cd7'],
	blue: ['#4a479d', '#295caa', '#0067b3'],
	violet: ['#7e3f98', '#7251a1', '#5d4fa1'],
	purple: ['#b41e8e', '#a4238f', '#922790'],
	pink: ['#d80f88', '#ef519e', '#cf1487']
};
