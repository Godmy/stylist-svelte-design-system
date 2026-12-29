import { createScoreLayout } from '$stylist/color/function/create/score-layout';
import { resolveColorContrast } from '$stylist/color/function/resolve/color-contrast';
import { resolveMelodyUnit } from '$stylist/color/function/resolve/melody-unit';
import { resolveNoteLayers } from '$stylist/color/function/resolve/note-layers';
import type { RecipeColorMelody } from '$stylist/color/interface/recipe/color-melody';

/** Voices of ColorMelody: notes with their widths in rem, bar lines and slurs. */
export function createColorMelodyState(getProps: () => RecipeColorMelody) {
	const props = $derived(getProps());
	const scores = $derived([props.notes, ...(props.voices ?? [])]);
	const unit = $derived(resolveMelodyUnit(scores.flat(), 2.75, 1.4));
	const layout = $derived(createScoreLayout(scores, 0, props.metre));
	const voices = $derived(
		layout.voices.map(({ columns }, voice) => {
			const notes = scores[voice];
			const active = typeof props.active === 'number' ? [props.active] : (props.active ?? []);
			const items = columns.map(({ note, start }, index) => {
				const layers = resolveNoteLayers(note, props.system);
				const joined = !!notes[index - 1]?.slurred;
				return {
					note,
					layers,
					active: active[voice] === index,
					width: note.beats * unit,
					ink: resolveColorContrast(layers.at(-1)?.hex ?? '#231f20'),
					/** Colour of a sign over the highest layer. */
					light: resolveColorContrast(layers[0]?.hex ?? '#231f20'),
					/** Under a slur the syllable goes on, as in frame 103. */
					lyric: note.lyric ?? (joined ? '–' : ''),
					joined,
					joins: !!note.slurred && index < notes.length - 1,
					/** Bar lines that fall on the note, from its left edge. */
					bars: layout.bars
						.filter((bar) => bar > start - 0.01 && bar < start + note.beats - 0.01)
						.map((bar) => (bar - start) * unit),
					outside:
						!!note.tone &&
						!!props.scale &&
						[note.tone, ...(note.chord ?? [])].some((tone) => !props.scale?.includes(tone.step))
				};
			});
			return {
				items,
				/** Room for the chord with the most tones. */
				height: Math.max(3.5, 1.6 * Math.max(0, ...items.map((item) => item.layers.length)))
			};
		})
	);
	return {
		get voices() {
			return voices;
		}
	};
}
export default createColorMelodyState;
