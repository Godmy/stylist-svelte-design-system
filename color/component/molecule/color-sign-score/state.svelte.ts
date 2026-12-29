import { TOKEN_COLOR_SCALE_STEP } from '$stylist/color/const/array/color-scale-step';
import { createMelodyColumns } from '$stylist/color/function/create/melody-columns';
import { resolveMelodyUnit } from '$stylist/color/function/resolve/melody-unit';
import { resolveNoteValue } from '$stylist/color/function/resolve/note-value';
import { serializeMelodyNames } from '$stylist/color/function/serialize/melody-names';
import type { RecipeColorSignScore } from '$stylist/color/interface/recipe/color-sign-score';

/** Signs of ColorSignScore: an octave is a row, the look of a note tells its duration. */
export function createColorSignScoreState(getProps: () => RecipeColorSignScore) {
	const props = $derived(getProps());
	const unit = $derived(resolveMelodyUnit(props.notes, 30, 28));
	const left = $derived(props.metre ? 46 : 26);
	const row = 60;
	const layout = $derived(createMelodyColumns(props.notes, 0, props.metre));
	const top = $derived(Math.floor(layout.high / 12));
	const bottom = $derived(Math.floor(layout.low / 12));
	const columns = $derived(
		layout.columns.map(({ note, start, tones }) => {
			const heads = tones.map((number) => ({
				step: TOKEN_COLOR_SCALE_STEP[number % 12],
				y: 24 + (top - Math.floor(number / 12) + 1) * row - ((number % 12) + 0.5) * (row / 12)
			}));
			return {
				x: left + start * unit,
				width: note.beats * unit,
				lyric: note.lyric ?? '',
				value: resolveNoteValue(note.beats),
				heads,
				top: Math.min(...heads.map((head) => head.y)),
				bottom: Math.max(...heads.map((head) => head.y))
			};
		})
	);
	const slurs = $derived(
		layout.slurs.map(({ from, to }) => ({
			start: columns[from].x + 9,
			end: columns[to].x + 9,
			y: 12 + Math.max(...columns.slice(from, to + 1).map((column) => column.bottom))
		}))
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
		get slurs() {
			return slurs;
		},
		get bars() {
			return layout.bars.map((bar) => left + bar * unit - 4);
		},
		get width() {
			return left + 6 + layout.beats * unit;
		},
		get height() {
			return 24 + (top - bottom + 1) * row + 20;
		},
		/** Notes in turn for assistive technology. */
		names(rest: string) {
			return serializeMelodyNames(props.notes, rest, props.metre);
		}
	};
}
export default createColorSignScoreState;
