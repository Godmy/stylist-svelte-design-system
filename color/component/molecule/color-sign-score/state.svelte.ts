import { TOKEN_COLOR_SCALE_STEP } from '$stylist/color/const/array/color-scale-step';
import { createMelodyColumns } from '$stylist/color/function/create/melody-columns';
import { resolveNoteLayers } from '$stylist/color/function/resolve/note-layers';
import type { RecipeColorSignScore } from '$stylist/color/interface/recipe/color-sign-score';

/** Signs of ColorSignScore: an octave is a row, long notes are hollow, short ones have a flag. */
export function createColorSignScoreState(getProps: () => RecipeColorSignScore) {
	const props = $derived(getProps());
	const unit = 30;
	const row = 60;
	const layout = $derived(createMelodyColumns(props.notes, 0));
	const top = $derived(Math.floor(layout.high / 12));
	const bottom = $derived(Math.floor(layout.low / 12));
	const columns = $derived(
		layout.columns.map(({ note, start, tones }) => {
			const heads = tones.map((number) => ({
				step: TOKEN_COLOR_SCALE_STEP[number % 12],
				y: 24 + (top - Math.floor(number / 12) + 1) * row - ((number % 12) + 0.5) * (row / 12)
			}));
			return {
				x: 26 + start * unit,
				width: Math.max(note.beats, 0.75) * unit,
				lyric: note.lyric ?? '',
				long: note.beats >= 2,
				short: note.beats < 1,
				heads,
				top: Math.min(...heads.map((head) => head.y)),
				bottom: Math.max(...heads.map((head) => head.y))
			};
		})
	);
	return {
		get columns() {
			return columns;
		},
		get octaves() {
			return Array.from({ length: top - bottom + 1 }, (_, index) => ({
				number: top - index,
				y: 24 + (index + 1) * row
			}));
		},
		get width() {
			return 32 + layout.beats * unit;
		},
		get height() {
			return 24 + (top - bottom + 1) * row + 20;
		},
		/** Notes in turn for assistive technology. */
		names(rest: string) {
			return props.notes
				.map(
					(note) =>
						resolveNoteLayers(note)
							.map((layer) => layer.name)
							.join('+') || rest
				)
				.join(', ');
		}
	};
}
export default createColorSignScoreState;
