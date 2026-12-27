import { COLOR_SCALE } from '$stylist/color/const/record/color-scale';
import { mergeColorBlend } from '$stylist/color/function/merge/color-blend';
import type { ColorSyllable } from '$stylist/color/type/object/color-syllable';

/** Colour of a syllable; a weak one is darker, as in frames 97, 98 and 102. */
export function resolveSyllableColor({ step, weak }: ColorSyllable): string | undefined {
	if (!step) return undefined;
	const { hex } = COLOR_SCALE[step];
	return weak ? mergeColorBlend(hex, '#000000', 0.18) : hex;
}
