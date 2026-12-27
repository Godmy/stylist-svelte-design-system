import { TOKEN_COLOR_SCALE_STEP } from '$stylist/color/const/array/color-scale-step';
import { COLOR_SCALE } from '$stylist/color/const/record/color-scale';
import type { ColorAccidental } from '$stylist/color/type/alias/color-accidental';
import type { ColorScaleStep } from '$stylist/color/type/alias/color-scale-step';

/** Name of a note as its key spells it: `C♯`, or `D♭` in a flat key. */
export function resolveStepName(
	step: ColorScaleStep,
	accidental: ColorAccidental = 'sharp'
): string {
	const note = COLOR_SCALE[step].note ?? '';
	if (accidental !== 'flat' || !note.endsWith('♯')) return note;
	const next = TOKEN_COLOR_SCALE_STEP[(TOKEN_COLOR_SCALE_STEP.indexOf(step) + 1) % 12];
	return `${COLOR_SCALE[next].note}♭`;
}
