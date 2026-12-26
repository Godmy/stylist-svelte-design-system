import { TOKEN_COLOR_SCALE_STEP } from '$stylist/color/const/array/color-scale-step';
import type { ColorTone } from '$stylist/color/type/object/color-tone';

/** Frequency of a tone in hertz: equal temperament, A of the fourth octave is 440 Hz. */
export function resolveToneFrequency({ step, octave }: ColorTone): number {
	return 440 * 2 ** (octave - 4 + (TOKEN_COLOR_SCALE_STEP.indexOf(step) - 9) / 12);
}
