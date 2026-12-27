import { TOKEN_COLOR_SCALE_STEP } from '$stylist/color/const/array/color-scale-step';
import { createMelodyColumns } from '$stylist/color/function/create/melody-columns';
import { resolveNoteLayers } from '$stylist/color/function/resolve/note-layers';
import { resolveToneColor } from '$stylist/color/function/resolve/tone-color';
import { resolveToneName } from '$stylist/color/function/resolve/tone-name';
import type { RecipeColorStaff } from '$stylist/color/interface/recipe/color-staff';

/** Bands of ColorStaff, one for every semitone, and the notes on them. */
export function createColorStaffState(getProps: () => RecipeColorStaff) {
	const props = $derived(getProps());
	const unit = 30;
	const layout = $derived(createMelodyColumns(props.notes, 2));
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
			x: 34 + start * unit,
			width: Math.max(note.beats, 0.75) * unit,
			lyric: note.lyric?.slice(0, 4),
			heads: tones.map((number) => ({
				y: (layout.high - number + 0.5) * height,
				hex: bands[layout.high - number].hex
			}))
		}))
	);
	return {
		get bands() {
			return bands;
		},
		get columns() {
			return columns;
		},
		get width() {
			return 40 + layout.beats * unit;
		},
		get height() {
			return bands.length * height;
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
export default createColorStaffState;
