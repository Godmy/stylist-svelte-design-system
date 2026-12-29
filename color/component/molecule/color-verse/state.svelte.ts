import { createVerseLines } from '$stylist/color/function/create/verse-lines';
import type { RecipeColorVerse } from '$stylist/color/interface/recipe/color-verse';

/** Shapes of ColorVerse. The rows have one scale: a beat is equally wide in all of them. */
export function createColorVerseState(getProps: () => RecipeColorVerse) {
	const props = $derived(getProps());
	const unit = 48;
	const row = 80;
	const lines = $derived(createVerseLines(props.text, props.language));
	const rows = $derived(
		lines.map((line, order) => ({
			beats: line.beats,
			y: order * row + 4,
			words: line.words.map((word) => {
				const stress = word.findIndex((syllable) => syllable.stressed);
				const shapes = word.map((syllable, index) => {
					const first = index === 0;
					const last = index === word.length - 1;
					// The gap between words is cut out of their edges, so time is not shifted.
					const left = syllable.start * unit + (first ? 2 : 0);
					const right = (syllable.start + syllable.beats) * unit - (last ? 2 : 0);
					const from = syllable.stressed ? (word[index - 1] ?? syllable) : syllable;
					const to = syllable.stressed ? (word[index + 1] ?? syllable) : syllable;
					// Farther syllables reach under the neighbour of the stress.
					const far = stress < 0 || Math.abs(index - stress) < 2 ? 0 : unit / 2;
					return {
						...syllable,
						order: Math.abs(index - stress),
						left,
						right,
						middle: (left + right) / 2,
						/** A stressed vowel swells under its neighbours. */
						waveLeft: from.start * unit + 2 - (index > stress ? far : 0),
						waveRight: (to.start + to.beats) * unit - 2 + (index < stress ? far : 0),
						height: syllable.stressed ? 52 : 42
					};
				});
				return {
					shapes,
					// From the farthest syllables to the stress, its neighbours are on top.
					waves:
						stress < 0
							? shapes
							: shapes.toSorted(
									(a, b) => (b.order === 1 ? 0 : b.order + 1) - (a.order === 1 ? 0 : a.order + 1)
								)
				};
			})
		}))
	);
	return {
		get rows() {
			return rows;
		},
		get end() {
			return Math.max(0, ...lines.map((line) => line.beats)) * unit;
		},
		get height() {
			return rows.length * row;
		},
		/** Lines in turn for assistive technology. */
		names(beats: (count: number) => string) {
			return lines
				.map(
					(line) =>
						`${line.words
							.map((word) => word.map((syllable) => syllable.label).join('-'))
							.join(' ')} (${beats(line.beats)})`
				)
				.join('; ');
		}
	};
}
export default createColorVerseState;
