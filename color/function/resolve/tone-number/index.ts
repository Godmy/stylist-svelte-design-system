import { TOKEN_COLOR_SCALE_STEP } from '$stylist/color/const/array/color-scale-step';
import type { ColorTone } from '$stylist/color/type/object/color-tone';

/** Place of a tone among all semitones: C of the octave 0 is 0. */
export function resolveToneNumber({ step, octave }: ColorTone): number {
	return octave * 12 + TOKEN_COLOR_SCALE_STEP.indexOf(step);
}
