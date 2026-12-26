import { resolveToneName } from '$stylist/color/function/resolve/tone-name';
import type { ColorNote } from '$stylist/color/type/object/color-note';

/** Melody as text: `C4 F#4:2 -:1`. The number after the colon is the duration in beats. */
export function serializeMelodyNotation(notes: readonly ColorNote[]): string {
	return notes
		.map(({ tone, beats }) => {
			const name = tone ? resolveToneName(tone).replace('♯', '#') : '-';
			return beats === 1 ? name : `${name}:${beats}`;
		})
		.join(' ');
}
