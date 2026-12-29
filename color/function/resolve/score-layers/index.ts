import { resolveNoteLayers } from '$stylist/color/function/resolve/note-layers';
import type { ColorNote } from '$stylist/color/type/object/color-note';
import type { ColorSystem } from '$stylist/color/type/object/color-system';

/** Colour layers of all that sounds, highest first; `active` holds a note index for every voice. */
export function resolveScoreLayers(
	voices: readonly (readonly ColorNote[])[],
	active: readonly number[],
	system?: ColorSystem
) {
	return active
		.flatMap((note, voice) => {
			const item = voices[voice]?.[note];
			return item ? resolveNoteLayers(item, system) : [];
		})
		.toSorted((first, second) => second.number - first.number);
}
