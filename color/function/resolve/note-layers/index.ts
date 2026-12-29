import { COLOR_SCALE } from '$stylist/color/const/record/color-scale';
import { mergeColorBlend } from '$stylist/color/function/merge/color-blend';
import { resolveToneColor } from '$stylist/color/function/resolve/tone-color';
import { resolveToneName } from '$stylist/color/function/resolve/tone-name';
import { resolveToneNumber } from '$stylist/color/function/resolve/tone-number';
import type { ColorNote } from '$stylist/color/type/object/color-note';
import type { ColorSystem } from '$stylist/color/type/object/color-system';

/**
 * Tones of a note or a chord as colour layers from the highest to the lowest; empty for a rest.
 * A tremolo is striped by `stripe`, the colour of its neighbour or a darker one, as in frame 80.
 * Quiet notes move toward gray and loud ones toward white, the colours of p and ff in frame 99.
 */
export function resolveNoteLayers(
	{ tone, chord = [], loudness, tremolo }: ColorNote,
	system?: ColorSystem
): readonly {
	readonly name: string;
	readonly number: number;
	readonly hex: string;
	readonly stripe?: string;
}[] {
	const mark = loudness && COLOR_SCALE[loudness === 'p' ? 'gray' : 'white'].hex;
	const layers = (tone ? [tone, ...chord] : [])
		.toSorted((first, second) => resolveToneNumber(second) - resolveToneNumber(first))
		.map((item) => {
			const hex = resolveToneColor(item, system);
			return {
				name: resolveToneName(item),
				number: resolveToneNumber(item),
				hex: mark ? mergeColorBlend(hex, mark, 0.4) : hex
			};
		});
	return tremolo
		? layers.map((layer, index) => ({
				...layer,
				stripe:
					(layers[index + 1] ?? layers[index - 1])?.hex ??
					mergeColorBlend(layer.hex, '#231f20', 0.4)
			}))
		: layers;
}
