import type { ColorScaleStep } from '$stylist/color/type/alias/color-scale-step';

/** Hatching of every chromatic step: strokes of one seamless 12 by 12 tile. */
export const COLOR_HATCH_PATH: Readonly<Record<ColorScaleStep, string>> = {
	scarlet: 'M3 0V12M9 0V12',
	orange: 'M3 0V12M9 1V5M9 7V11',
	yellow: 'M3 1V5M3 7V11M9 1V5M9 7V11',
	'yellow-green': 'M1 1L5 5M7 7L11 11M7 1L11 5M1 7L5 11',
	'warm-green': 'M-1 -1L13 13M5 -1L13 7M-1 5L7 13',
	green: 'M-1 13L13 -1M-1 7L7 -1M5 13L13 5',
	emerald: 'M0 3H12M0 9Q1.5 6.5 3 9T6 9T9 9T12 9',
	sky: 'M0 3Q1.5 .5 3 3T6 3T9 3T12 3M0 9Q1.5 6.5 3 9T6 9T9 9T12 9',
	blue: 'M3 0Q.5 1.5 3 3T3 6T3 9T3 12M9 0Q6.5 1.5 9 3T9 6T9 9T9 12',
	violet: 'M-1 -1L13 13M5 -1L13 7M-1 5L7 13M-1 13L13 -1M-1 7L7 -1M5 13L13 5',
	purple: 'M3 0V12M9 0V12M0 3H12M0 9H12',
	pink: 'M0 3H12M0 9H12'
};
