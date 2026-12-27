import { COLOR_NOTE_ASSOCIATION } from '$stylist/color/const/record/color-note-association';
import { COLOR_OCTAVE_TINT } from '$stylist/color/const/record/color-octave-tint';
import { COLOR_OCTAVE_WARMTH } from '$stylist/color/const/record/color-octave-warmth';
import { COLOR_SCALE } from '$stylist/color/const/record/color-scale';
import { mergeColorBlend } from '$stylist/color/function/merge/color-blend';
import type { ColorSystem } from '$stylist/color/type/object/color-system';
import type { ColorTone } from '$stylist/color/type/object/color-tone';

/**
 * Colour of a tone: the hue comes from the note, the lightness from the octave. The system may
 * take the hues of another author, whose missing notes are gray, or colour octaves by warmth.
 */
export function resolveToneColor(
	{ step, octave }: ColorTone,
	{ author = 'yuryev', octaves = 'saturation' }: ColorSystem = {}
): string {
	if (author === 'yuryev' && octaves === 'warm-cold') {
		const [low, middle, high] = COLOR_OCTAVE_WARMTH[step];
		const place = Math.min(Math.max(octave, 2), 6);
		return place < 4
			? mergeColorBlend(low, middle, (place - 2) / 2)
			: mergeColorBlend(middle, high, (place - 4) / 2);
	}
	const hex =
		author === 'yuryev'
			? COLOR_SCALE[step].hex
			: (COLOR_NOTE_ASSOCIATION[author][step] ?? COLOR_SCALE.gray.hex);
	const tint = COLOR_OCTAVE_TINT[Math.min(Math.max(Math.round(octave), 1), 7)];
	return mergeColorBlend(hex, tint.toward, tint.share);
}
