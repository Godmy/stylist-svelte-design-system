import { resolveToneColor } from '$stylist/color/function/resolve/tone-color';
import { resolveToneFrequency } from '$stylist/color/function/resolve/tone-frequency';
import { resolveToneName } from '$stylist/color/function/resolve/tone-name';
import type { ColorNote } from '$stylist/color/type/object/color-note';

/** Tones of a note or a chord as colour layers from the highest to the lowest; empty for a rest. */
export function resolveNoteLayers({ tone, chord = [] }: ColorNote): readonly {
	readonly name: string;
	readonly hex: string;
}[] {
	return (tone ? [tone, ...chord] : [])
		.toSorted((first, second) => resolveToneFrequency(second) - resolveToneFrequency(first))
		.map((item) => ({ name: resolveToneName(item), hex: resolveToneColor(item) }));
}
