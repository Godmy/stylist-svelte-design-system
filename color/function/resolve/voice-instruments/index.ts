import type { ColorEnsemble } from '$stylist/color/type/alias/color-ensemble';
import type { ColorInstrument } from '$stylist/color/type/alias/color-instrument';

/** Instruments of a voice; the last list of the ensemble also covers the voices after it. */
export function resolveVoiceInstruments(
	ensemble: ColorEnsemble,
	voice: number
): readonly ColorInstrument[] {
	return ensemble[voice] ?? ensemble.at(-1) ?? ['tone'];
}
