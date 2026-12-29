import { TOKEN_COLOR_SCALE_STEP } from '$stylist/color/const/array/color-scale-step';
import { createScoreLayout } from '$stylist/color/function/create/score-layout';
import { createScoreSlices } from '$stylist/color/function/create/score-slices';
import { resolveActiveSpan } from '$stylist/color/function/resolve/active-span';
import { resolveMelodyUnit } from '$stylist/color/function/resolve/melody-unit';
import { resolveToneColor } from '$stylist/color/function/resolve/tone-color';
import { resolveToneName } from '$stylist/color/function/resolve/tone-name';
import { serializeMelodyNames } from '$stylist/color/function/serialize/melody-names';
import type { RecipeColorStaff } from '$stylist/color/interface/recipe/color-staff';

/** Bands of ColorStaff, one for every semitone, and the notes on them. */
export function createColorStaffState(getProps: () => RecipeColorStaff) {
	const props = $derived(getProps());
	const voices = $derived([props.notes, ...(props.voices ?? [])]);
	const unit = $derived(resolveMelodyUnit(voices.flat(), 30, 23));
	const left = $derived(props.metre ? 54 : 34);
	const layout = $derived(createScoreLayout(voices, 2, props.metre));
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
		layout.voices.map((voice, order) =>
			voice.columns.map(({ note, start, tones }) => {
				const x = left + start * unit;
				const heads = tones.map((number) => ({
					y: (layout.high - number + 0.5) * height,
					hex: bands[layout.high - number].hex
				}));
				const top = Math.min(...heads.map((head) => head.y));
				const bottom = Math.max(...heads.map((head) => head.y));
				// The stems of several voices look apart: up in the higher half, down in the lower.
				const up = order < layout.voices.length / 2;
				const edge = x + (up ? 21 : 3);
				return {
					x,
					width: note.beats * unit,
					lyric: note.lyric?.slice(0, 4),
					bottom,
					heads,
					tremolo: note.tremolo,
					fermata: note.fermata && Math.max((heads.length ? top : 24) - 13, 11),
					stem: heads.length &&
						layout.voices.length > 1 && {
							x1: edge,
							x2: edge,
							y1: up ? Math.max(top - 26, 2) : top,
							y2: up ? bottom : Math.min(bottom + 26, bands.length * height - 2)
						}
				};
			})
		)
	);
	const active = $derived(resolveActiveSpan(layout.voices, props.active));
	/** Stretches where every voice rests. */
	const silences = $derived(
		createScoreSlices(voices)
			.filter((slice) => slice.notes.every((note, voice) => !voices[voice][note]?.tone))
			.map((slice) => ({ x: left + slice.start * unit, width: slice.beats * unit }))
	);
	const slurs = $derived(
		layout.voices.flatMap((voice, order) =>
			voice.slurs.map(({ from, to }) => ({
				start: columns[order][from].x + 12,
				end: columns[order][to].x + 12,
				y:
					13 +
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
		get bands() {
			return bands;
		},
		get columns() {
			return columns.flat();
		},
		get silences() {
			return silences;
		},
		/** Place of the sounding notes. */
		get active() {
			return active && { x: left + active.start * unit, width: active.beats * unit };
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
		names(word: Parameters<typeof serializeMelodyNames>[1]) {
			return serializeMelodyNames(voices, word, props.metre);
		}
	};
}
export default createColorStaffState;
