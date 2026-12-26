import { TOKEN_COLOR_SCALE_STEP } from '$stylist/color/const/array/color-scale-step';
import type { ColorMode } from '$stylist/color/type/alias/color-mode';
import type { ColorTone } from '$stylist/color/type/object/color-tone';

/**
 * Triad from the bass up. Inversion 0 is the root position, 1 the sixth chord, 2 the six-four
 * chord. `member` tells the root (0), the third (1) and the fifth (2) apart.
 */
export function resolveChordTones(
	root: ColorTone,
	mode: ColorMode = 'major',
	inversion: 0 | 1 | 2 = 0
): readonly (ColorTone & { readonly member: 0 | 1 | 2 })[] {
	const start = TOKEN_COLOR_SCALE_STEP.indexOf(root.step);
	const intervals = [0, mode === 'major' ? 4 : 3, 7];
	return ([0, 1, 2] as const).map((position) => {
		const member = ((position + inversion) % 3) as 0 | 1 | 2;
		const semitone = start + intervals[member] + (position + inversion > 2 ? 12 : 0);
		return {
			member,
			step: TOKEN_COLOR_SCALE_STEP[semitone % 12],
			octave: root.octave + Math.floor(semitone / 12)
		};
	});
}
