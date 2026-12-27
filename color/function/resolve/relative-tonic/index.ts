import { TOKEN_COLOR_SCALE_STEP } from '$stylist/color/const/array/color-scale-step';
import type { ColorMode } from '$stylist/color/type/alias/color-mode';
import type { ColorScaleStep } from '$stylist/color/type/alias/color-scale-step';

/** Tonic of the relative key: of the minor key for a major tonic and the other way round. */
export function resolveRelativeTonic(tonic: ColorScaleStep, mode: ColorMode): ColorScaleStep {
	const shift = mode === 'major' ? 9 : 3;
	return TOKEN_COLOR_SCALE_STEP[(TOKEN_COLOR_SCALE_STEP.indexOf(tonic) + shift) % 12];
}
