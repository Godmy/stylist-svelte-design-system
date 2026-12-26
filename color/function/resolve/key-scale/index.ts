import { TOKEN_COLOR_SCALE_STEP } from '$stylist/color/const/array/color-scale-step';
import type { ColorMode } from '$stylist/color/type/alias/color-mode';
import type { ColorScaleStep } from '$stylist/color/type/alias/color-scale-step';

/** Seven steps of a major or natural minor key, from the tonic up. */
export function resolveKeyScale(
	tonic: ColorScaleStep,
	mode: ColorMode = 'major'
): readonly ColorScaleStep[] {
	const start = TOKEN_COLOR_SCALE_STEP.indexOf(tonic);
	const intervals = mode === 'major' ? [0, 2, 4, 5, 7, 9, 11] : [0, 2, 3, 5, 7, 8, 10];
	return intervals.map((interval) => TOKEN_COLOR_SCALE_STEP[(start + interval) % 12]);
}
