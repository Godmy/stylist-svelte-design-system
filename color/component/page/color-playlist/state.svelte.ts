import { COLOR_CATALOG } from '$stylist/color/const/record/color-catalog';
import { resolveNoteLayers } from '$stylist/color/function/resolve/note-layers';
import { transformNotationToMelody } from '$stylist/color/function/transform/notation-to-melody';
import { transformTextToMelody } from '$stylist/color/function/transform/text-to-melody';
import type { RecipeColorPlaylist } from '$stylist/color/interface/recipe/color-playlist';
import type { ColorEnsemble } from '$stylist/color/type/alias/color-ensemble';
import type { ColorKey } from '$stylist/color/type/alias/color-key';
import type { ColorMode } from '$stylist/color/type/alias/color-mode';
import type { ColorWork } from '$stylist/color/type/object/color-work';

/** Chosen piece of ColorPlaylist; the composer below edits a copy of it. */
export function createColorPlaylistState(getProps: () => RecipeColorPlaylist) {
	const props = $derived(getProps());
	const works = $derived(props.works ?? COLOR_CATALOG[props.catalog ?? 'winter']);
	const copy = (work?: ColorWork) => ({
		text: work?.text ?? '',
		notation: work?.notation ?? '',
		tempo: work?.tempo ?? 120,
		key: work?.key ?? ('' as ColorKey | ''),
		mode: work?.mode ?? ('major' as ColorMode),
		instruments: work?.instruments ?? ([['piano']] as ColorEnsemble),
		suggested: work?.instruments
	});
	// Another set of works begins with its first piece.
	const draft = $derived.by(() => {
		const fields = $state(copy(Object.values(works)[0]));
		return fields;
	});
	let turn = $state(0);
	const pieces = $derived(
		Object.entries(works).map(([id, work]) => {
			const notes = work.notation
				? transformNotationToMelody(work.notation).notes
				: transformTextToMelody(work.text ?? '', 4, work.language);
			return {
				id,
				work,
				/** Colours of the first notes, a cover of the piece. */
				colors: notes.flatMap((note) => resolveNoteLayers(note)[0]?.hex ?? []).slice(0, 16)
			};
		})
	);
	return {
		get works() {
			return works;
		},
		get pieces() {
			return pieces;
		},
		get draft() {
			return draft;
		},
		/** Grows with every choice: the composer starts anew and the previous piece falls silent. */
		get turn() {
			return turn;
		},
		chosen(work: ColorWork) {
			return draft.notation === (work.notation ?? '') && draft.text === (work.text ?? '');
		},
		choose(work: ColorWork) {
			Object.assign(draft, copy(work));
			turn += 1;
		}
	};
}
export default createColorPlaylistState;
