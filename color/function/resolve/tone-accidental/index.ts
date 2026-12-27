import { COLOR_SCALE } from '$stylist/color/const/record/color-scale';
import { resolveKeyAccidental } from '$stylist/color/function/resolve/key-accidental';
import type { ColorAccidental } from '$stylist/color/type/alias/color-accidental';
import type { ColorMode } from '$stylist/color/type/alias/color-mode';
import type { ColorScaleStep } from '$stylist/color/type/alias/color-scale-step';

/** How a note is spelled in a key. White keys are taken as naturals: E-sharp and C-flat are not. */
export function resolveToneAccidental(
	step: ColorScaleStep,
	tonic: ColorScaleStep,
	mode: ColorMode = 'major'
): ColorAccidental {
	if (!COLOR_SCALE[step].note?.endsWith('♯')) return 'natural';
	const accidental = resolveKeyAccidental(tonic, mode);
	return accidental === 'natural' ? 'sharp' : accidental;
}
