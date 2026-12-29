import { resolveNoteLayers } from '$stylist/color/function/resolve/note-layers';
import type { ColorMetre } from '$stylist/color/type/object/color-metre';
import type { ColorNote } from '$stylist/color/type/object/color-note';

/** Metre and notes in turn for assistive technology; `rest` is the word for a rest. */
export function serializeMelodyNames(
	notes: readonly ColorNote[],
	rest: string,
	metre?: ColorMetre
): string {
	return [
		...(metre ? [`${metre.count}/${metre.unit}`] : []),
		...notes.map(
			(note) =>
				resolveNoteLayers(note)
					.map((layer) => layer.name)
					.join('+') || rest
		)
	].join(', ');
}
