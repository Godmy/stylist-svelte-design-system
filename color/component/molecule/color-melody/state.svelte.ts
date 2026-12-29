import { createMelodyColumns } from '$stylist/color/function/create/melody-columns';
import { resolveColorContrast } from '$stylist/color/function/resolve/color-contrast';
import { resolveMelodyUnit } from '$stylist/color/function/resolve/melody-unit';
import { resolveNoteLayers } from '$stylist/color/function/resolve/note-layers';
import type { RecipeColorMelody } from '$stylist/color/interface/recipe/color-melody';

/** Notes of ColorMelody with their widths in rem, bar lines and slurs. */
export function createColorMelodyState(getProps: () => RecipeColorMelody) {
	const props = $derived(getProps());
	const unit = $derived(resolveMelodyUnit(props.notes, 2.75, 1.4));
	const layout = $derived(createMelodyColumns(props.notes, 0, props.metre));
	const items = $derived(
		layout.columns.map(({ note, start }, index) => {
			const layers = resolveNoteLayers(note, props.system);
			const joined = !!props.notes[index - 1]?.slurred;
			return {
				note,
				layers,
				width: note.beats * unit,
				ink: resolveColorContrast(layers.at(-1)?.hex ?? '#231f20'),
				/** Under a slur the syllable goes on, as in frame 103. */
				lyric: note.lyric ?? (joined ? '–' : ''),
				joined,
				joins: !!note.slurred && index < props.notes.length - 1,
				/** Bar lines that fall on the note, from its left edge. */
				bars: layout.bars
					.filter((bar) => bar > start - 0.01 && bar < start + note.beats - 0.01)
					.map((bar) => (bar - start) * unit),
				outside:
					!!note.tone &&
					!!props.scale &&
					[note.tone, ...(note.chord ?? [])].some((tone) => !props.scale?.includes(tone.step))
			};
		})
	);
	return {
		get items() {
			return items;
		}
	};
}
export default createColorMelodyState;
