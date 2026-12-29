import { TOKEN_COLOR_SCALE_STEP } from '$stylist/color/const/array/color-scale-step';
import { createScoreLayout } from '$stylist/color/function/create/score-layout';
import { resolveActiveSpan } from '$stylist/color/function/resolve/active-span';
import { resolveMelodyUnit } from '$stylist/color/function/resolve/melody-unit';
import { resolveNoteValue } from '$stylist/color/function/resolve/note-value';
import { serializeMelodyNames } from '$stylist/color/function/serialize/melody-names';
import type { RecipeColorSignScore } from '$stylist/color/interface/recipe/color-sign-score';

/** Signs of ColorSignScore: an octave is a row, the look of a note tells its duration. */
export function createColorSignScoreState(getProps: () => RecipeColorSignScore) {
	const props = $derived(getProps());
	const voices = $derived([props.notes, ...(props.voices ?? [])]);
	const unit = $derived(resolveMelodyUnit(voices.flat(), 30, 28));
	const left = $derived(props.metre ? 46 : 26);
	const row = 60;
	// Stems of the lower voices hang under the last row.
	const foot = $derived(voices.length > 1 ? 44 : 20);
	const layout = $derived(createScoreLayout(voices, 0, props.metre));
	const top = $derived(Math.floor(layout.high / 12));
	const bottom = $derived(Math.floor(layout.low / 12));
	const columns = $derived(
		layout.voices.map((voice, order) =>
			voice.columns.map(({ note, start, tones }) => {
				const heads = tones.map((number) => ({
					step: TOKEN_COLOR_SCALE_STEP[number % 12],
					y: 24 + (top - Math.floor(number / 12) + 1) * row - ((number % 12) + 0.5) * (row / 12)
				}));
				const x = left + start * unit;
				const highest = Math.min(...heads.map((head) => head.y));
				const lowest = Math.max(...heads.map((head) => head.y));
				// Stems go up in the higher half of the voices and down in the lower one.
				const up = order < layout.voices.length / 2;
				const inner = order > 0 && order < layout.voices.length - 1;
				const middle = ((top - bottom + 1) * row * (order + 0.5)) / layout.voices.length;
				return {
					x,
					width: note.beats * unit,
					lyric: note.lyric ?? '',
					value: resolveNoteValue(note.beats),
					heads,
					bottom: lowest,
					edge: x + (up ? 18 : 0),
					tip: up ? highest - 24 : lowest + 24,
					root: up ? lowest : highest,
					/** Which way flags and strokes go from the tip of the stem. */
					turn: up ? 1 : -1,
					/** Rests of inner voices would fall on the notes of others and are left out. */
					rest: inner
						? undefined
						: layout.voices.length > 1
							? 24 + middle
							: (24 + (top - bottom + 1) * row + foot) / 2,
					tremolo: note.tremolo,
					fermata: note.fermata && (heads.length ? Math.max(highest - 13, 11) : 11 + middle)
				};
			})
		)
	);
	const active = $derived(resolveActiveSpan(layout.voices, props.active));
	const slurs = $derived(
		layout.voices.flatMap((voice, order) =>
			voice.slurs.map(({ from, to }) => ({
				start: columns[order][from].x + 9,
				end: columns[order][to].x + 9,
				y:
					12 +
					Math.max(
						...columns[order]
							.slice(from, to + 1)
							.filter((column) => column.heads.length)
							.map((column) => column.bottom)
					)
			}))
		)
	);
	return {
		get columns() {
			return columns.flat();
		},
		/** Place of the sounding notes. */
		get active() {
			return active && { x: left + active.start * unit, width: active.beats * unit };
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
			return 24 + (top - bottom + 1) * row + foot;
		},
		/** Notes in turn for assistive technology. */
		names(word: Parameters<typeof serializeMelodyNames>[1]) {
			return serializeMelodyNames(voices, word, props.metre);
		}
	};
}
export default createColorSignScoreState;
