import { TOKEN_COLOR_SCALE_STEP } from '$stylist/color/const/array/color-scale-step';
import { createMelodyColumns } from '$stylist/color/function/create/melody-columns';
import { resolveMelodyUnit } from '$stylist/color/function/resolve/melody-unit';
import { resolveToneColor } from '$stylist/color/function/resolve/tone-color';
import { resolveToneName } from '$stylist/color/function/resolve/tone-name';
import { serializeMelodyNames } from '$stylist/color/function/serialize/melody-names';
import type { RecipeColorStaff } from '$stylist/color/interface/recipe/color-staff';

/** Bands of ColorStaff, one for every semitone, and the notes on them. */
export function createColorStaffState(getProps: () => RecipeColorStaff) {
	const props = $derived(getProps());
	const unit = $derived(resolveMelodyUnit(props.notes, 30, 23));
	const left = $derived(props.metre ? 54 : 34);
	const layout = $derived(createMelodyColumns(props.notes, 2, props.metre));
	// Wide melodies get thinner bands.
	const height = $derived(layout.high - layout.low > 30 ? 8 : 14);
	const bands = $derived(
		Array.from({ length: layout.high - layout.low + 1 }, (_, index) => {
			const number = layout.high - index;
			const tone = {
				step: TOKEN_COLOR_SCALE_STEP[number % 12],
				octave: Math.floor(number / 12)
			};
			const name = resolveToneName(tone);
			return {
				number,
				height,
				y: index * height,
				hex: resolveToneColor(tone, props.system),
				name: name.includes('♯') ? '' : name
			};
		})
	);
	const columns = $derived(
		layout.columns.map(({ note, start, tones }) => ({
			x: left + start * unit,
			width: note.beats * unit,
			lyric: note.lyric?.slice(0, 4),
			bottom: (layout.high - Math.min(...tones) + 0.5) * height,
			heads: tones.map((number) => ({
				y: (layout.high - number + 0.5) * height,
				hex: bands[layout.high - number].hex
			}))
		}))
	);
	const slurs = $derived(
		layout.slurs.map(({ from, to }) => ({
			start: columns[from].x + 12,
			end: columns[to].x + 12,
			y: 13 + Math.max(...columns.slice(from, to + 1).map((column) => column.bottom))
		}))
	);
	return {
		get bands() {
			return bands;
		},
		get columns() {
			return columns;
		},
		get slurs() {
			return slurs;
		},
		get bars() {
			return layout.bars.map((bar) => left + bar * unit);
		},
		get width() {
			return left + 6 + layout.beats * unit;
		},
		get height() {
			return bands.length * height;
		},
		/** Notes in turn for assistive technology. */
		names(rest: string) {
			return serializeMelodyNames(props.notes, rest, props.metre);
		}
	};
}
export default createColorStaffState;
