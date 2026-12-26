import { TOKEN_COLOR_SCALE_STEP } from '$stylist/color/const/array/color-scale-step';
import type { ColorScaleStep } from '$stylist/color/type/alias/color-scale-step';

/** The step opposite on the colour circle: optically mixed, the two give an achromatic colour. */
export function resolveColorComplement(step: ColorScaleStep): ColorScaleStep {
	const count = TOKEN_COLOR_SCALE_STEP.length;
	return TOKEN_COLOR_SCALE_STEP[(TOKEN_COLOR_SCALE_STEP.indexOf(step) + count / 2) % count];
}
