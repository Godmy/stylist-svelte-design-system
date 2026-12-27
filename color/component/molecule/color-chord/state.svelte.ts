import { COLOR_SCALE } from '$stylist/color/const/record/color-scale';
import { createAccidentalShape } from '$stylist/color/function/create/accidental-shape';
import { resolveChordTones } from '$stylist/color/function/resolve/chord-tones';
import { resolveKeyAccidental } from '$stylist/color/function/resolve/key-accidental';
import { resolveStepName } from '$stylist/color/function/resolve/step-name';
import { resolveToneAccidental } from '$stylist/color/function/resolve/tone-accidental';
import type { RecipeColorChord } from '$stylist/color/interface/recipe/color-chord';
import type { ColorAccidental } from '$stylist/color/type/alias/color-accidental';

/** Tones of ColorChord with their colours, spelling and shapes. */
export function createColorChordState(getProps: () => RecipeColorChord) {
	const props = $derived(getProps());
	const mode = $derived(props.mode ?? 'major');
	const spelling = $derived(resolveKeyAccidental(props.root, mode));
	const tones = $derived(
		resolveChordTones({ step: props.root, octave: 4 }, mode, props.inversion).map((tone) => ({
			member: tone.member,
			hex: COLOR_SCALE[tone.step].hex,
			name: resolveStepName(tone.step, spelling),
			accidental: resolveToneAccidental(tone.step, props.root, mode)
		}))
	);
	return {
		get name() {
			return resolveStepName(props.root, spelling);
		},
		get tones() {
			return tones;
		},
		/** Every shape fits inside the previous one, whatever the two are. */
		shape(accidental: ColorAccidental, index: number) {
			return createAccidentalShape(accidental, [46, 31.5, 19][index]);
		}
	};
}
export default createColorChordState;
