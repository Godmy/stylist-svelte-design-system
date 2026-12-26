import { COLOR_OCTAVE_TINT } from '$stylist/color/const/record/color-octave-tint';
import { COLOR_SCALE } from '$stylist/color/const/record/color-scale';
import { mergeColorBlend } from '$stylist/color/function/merge/color-blend';
import type { ColorTone } from '$stylist/color/type/object/color-tone';

/** Colour of a tone: the hue comes from the note, the lightness from the octave. */
export function resolveToneColor({ step, octave }: ColorTone): string {
	const tint = COLOR_OCTAVE_TINT[Math.min(Math.max(Math.round(octave), 1), 7)];
	return mergeColorBlend(COLOR_SCALE[step].hex, tint.toward, tint.share);
}
