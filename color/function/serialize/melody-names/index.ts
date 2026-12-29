import { resolveNoteLayers } from '$stylist/color/function/resolve/note-layers';
import type { ColorMetre } from '$stylist/color/type/object/color-metre';
import type { ColorNote } from '$stylist/color/type/object/color-note';

/** Metre and notes in turn, voice after voice, for assistive technology; `word` translates. */
export function serializeMelodyNames(
	voices: readonly (readonly ColorNote[])[],
	word: (key: 'rest' | 'tremolo' | 'fermata') => string,
	metre?: ColorMetre
): string {
	const names = voices.map((notes) =>
		notes
			.map((note) =>
				[
					resolveNoteLayers(note)
						.map((layer) => layer.name)
						.join('+') || word('rest'),
					...(note.tremolo ? [word('tremolo')] : []),
					...(note.fermata ? [word('fermata')] : [])
				].join(' ')
			)
			.join(', ')
	);
	return [...(metre ? [`${metre.count}/${metre.unit}, `] : []), names.join('; ')].join('');
}
