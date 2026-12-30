import { resolveVoiceInstruments } from '$stylist/color/function/resolve/voice-instruments';
import type { RecipeColorInstruments } from '$stylist/color/interface/recipe/color-instruments';
import type { ColorEnsemble } from '$stylist/color/type/alias/color-ensemble';
import type { ColorInstrument } from '$stylist/color/type/alias/color-instrument';

/** Whose instruments ColorInstruments shows: those of the whole piece or of one voice. */
export function createColorInstrumentsState(getProps: () => RecipeColorInstruments) {
	const props = $derived(getProps());
	let selected = $state<number>();
	const rows = $derived(
		Array.from({ length: Math.max(props.voices ?? 1, 1) }, (_, voice) =>
			resolveVoiceInstruments(props.instruments ?? [], voice)
		)
	);
	const voice = $derived(selected !== undefined && selected < rows.length ? selected : undefined);
	return {
		/** Instruments of every voice of the piece. */
		get rows() {
			return rows;
		},
		/** The shown voice, or none for the whole piece. */
		get voice() {
			return voice;
		},
		set voice(value) {
			selected = value;
		},
		chosen(instrument: ColorInstrument) {
			return voice === undefined
				? rows.every((row) => row.length === 1 && row[0] === instrument)
				: rows[voice].includes(instrument);
		},
		/** Ensemble after a press on an instrument. */
		toggle(instrument: ColorInstrument): ColorEnsemble {
			if (voice === undefined) return [[instrument]];
			return rows.map((row, index) => {
				if (index !== voice) return row;
				return row.includes(instrument)
					? row.filter((item) => item !== instrument)
					: [...row, instrument];
			});
		}
	};
}
export default createColorInstrumentsState;
