import { TOKEN_COLOR_SCALE_STEP } from '$stylist/color/const/array/color-scale-step';
import { COLOR_SCALE } from '$stylist/color/const/record/color-scale';
import { resolveChordTones } from '$stylist/color/function/resolve/chord-tones';
import { resolveColorComplement } from '$stylist/color/function/resolve/color-complement';
import { resolveKeyScale } from '$stylist/color/function/resolve/key-scale';
import { resolveToneColor } from '$stylist/color/function/resolve/tone-color';
import type { ColorScaleStep } from '$stylist/color/type/alias/color-scale-step';

/** Colours that go with a step by the rules of the filmstrip: every group is found by its rule. */
export function resolveColorCombinations(step: ColorScaleStep) {
	const index = TOKEN_COLOR_SCALE_STEP.indexOf(step);
	const at = (shift: number) => TOKEN_COLOR_SCALE_STEP[(index + shift) % 12];
	const paint = (steps: readonly ColorScaleStep[]) =>
		steps.map((item) => ({ step: item, hex: COLOR_SCALE[item].hex }));
	const chord = (mode: 'major' | 'minor') =>
		paint(resolveChordTones({ step, octave: 4 }, mode).map((tone) => tone.step));
	return [
		{ rule: 'complement' as const, colors: paint([step, resolveColorComplement(step)]) },
		{ rule: 'fifth' as const, colors: paint([at(5), step, at(7)]) },
		{ rule: 'major' as const, colors: chord('major') },
		{ rule: 'minor' as const, colors: chord('minor') },
		{ rule: 'scale' as const, colors: paint(resolveKeyScale(step)) },
		{
			rule: 'octave' as const,
			colors: [1, 2, 3, 4, 5, 6, 7].map((octave) => ({
				step,
				hex: resolveToneColor({ step, octave })
			}))
		}
	];
}
