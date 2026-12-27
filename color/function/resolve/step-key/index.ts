import { TOKEN_COLOR_KEY } from '$stylist/color/const/array/color-key';
import { COLOR_KEY_TONIC } from '$stylist/color/const/record/color-key-tonic';
import type { ColorKey } from '$stylist/color/type/alias/color-key';
import type { ColorScaleStep } from '$stylist/color/type/alias/color-scale-step';

/** Key that begins with the given step. */
export function resolveStepKey(step: ColorScaleStep): ColorKey {
	return TOKEN_COLOR_KEY.find((key) => COLOR_KEY_TONIC[key] === step) ?? 'c';
}
