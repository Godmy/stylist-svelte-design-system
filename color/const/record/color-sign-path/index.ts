import type { ColorScaleStep } from '$stylist/color/type/alias/color-scale-step';

/** Geometric sign of every chromatic step in a 24 by 24 box. */
export const COLOR_SIGN_PATH: Readonly<Record<ColorScaleStep, string>> = {
	scarlet: 'M7 3H17V21H7ZM12 3V21',
	orange: 'M12 2L18 12L12 22L6 12ZM12 2V22',
	yellow: 'M3 5H21L12 21Z',
	'yellow-green': 'M5 3L21 12L5 21Z',
	'warm-green': 'M12 3L21 19H3Z',
	green: 'M2 12L12 6L22 12L12 18ZM2 12H22',
	emerald: 'M3 7H21A9 9 0 0 1 3 7Z',
	sky: 'M2 12A10 7 0 0 1 22 12A10 7 0 0 1 2 12ZM2 12H22',
	blue: 'M3 12A9 9 0 0 1 21 12A9 9 0 0 1 3 12Z',
	violet: 'M12 2L20.5 7V17L12 22L3.5 17V7Z',
	purple: 'M4 4H20V20H4Z',
	pink: 'M3 7H21V17H3ZM3 12H21'
};
