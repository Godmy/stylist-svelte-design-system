import { COLOR_SCALE } from '$stylist/color/const/record/color-scale';
import type { ColorTone } from '$stylist/color/type/object/color-tone';

/** Name of a tone such as `C♯4`. */
export function resolveToneName({ step, octave }: ColorTone): string {
	return `${COLOR_SCALE[step].note}${octave}`;
}
