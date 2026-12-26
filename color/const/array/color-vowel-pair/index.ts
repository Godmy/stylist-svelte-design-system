import type { ColorScaleStep } from '$stylist/color/type/alias/color-scale-step';

/** Vowels by Yuryev's principle of iotation: a plain vowel and its iotated neighbour in colour. */
export const TOKEN_COLOR_VOWEL_PAIR: readonly (readonly [ColorScaleStep, ColorScaleStep])[] = [
	['yellow', 'yellow-green'],
	['warm-green', 'green'],
	['blue', 'sky'],
	['purple', 'violet'],
	['scarlet', 'pink']
];
