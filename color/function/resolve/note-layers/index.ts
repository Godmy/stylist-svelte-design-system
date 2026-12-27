import { COLOR_SCALE } from '$stylist/color/const/record/color-scale';
import { mergeColorBlend } from '$stylist/color/function/merge/color-blend';
import { resolveToneColor } from '$stylist/color/function/resolve/tone-color';
import { resolveToneName } from '$stylist/color/function/resolve/tone-name';
import { resolveToneNumber } from '$stylist/color/function/resolve/tone-number';
import type { ColorNote } from '$stylist/color/type/object/color-note';
import type { ColorSystem } from '$stylist/color/type/object/color-system';

/**
 * Tones of a note or a chord as colour layers from the highest to the lowest; empty for a rest.
 * Quiet notes move toward gray and loud ones toward white, the colours of p and ff in frame 99.
 */
export function resolveNoteLayers(
	{ tone, chord = [], loudness }: ColorNote,
	system?: ColorSystem
): readonly { readonly name: string; readonly hex: string }[] {
	const mark = loudness && COLOR_SCALE[loudness === 'p' ? 'gray' : 'white'].hex;
	return (tone ? [tone, ...chord] : [])
		.toSorted((first, second) => resolveToneNumber(second) - resolveToneNumber(first))
		.map((item) => {
			const hex = resolveToneColor(item, system);
			return { name: resolveToneName(item), hex: mark ? mergeColorBlend(hex, mark, 0.4) : hex };
		});
}
