import { COLOR_SCALE } from '$stylist/color/const/record/color-scale';
import { resolveColorContrast } from '$stylist/color/function/resolve/color-contrast';
import { transformTextToSyllables } from '$stylist/color/function/transform/text-to-syllables';
import type { RecipeColorText } from '$stylist/color/interface/recipe/color-text';

/** Pieces of ColorText with their colours; coloured syllables are numbered as they sound. */
export function createColorTextState(getProps: () => RecipeColorText) {
	const props = $derived(getProps());
	const pieces = $derived.by(() => {
		let order = 0;
		return transformTextToSyllables(props.text).map((syllable) => {
			const hex = syllable.step && COLOR_SCALE[syllable.step].hex;
			return {
				...syllable,
				hex,
				ink: hex && resolveColorContrast(hex),
				order: hex ? order++ : -1
			};
		});
	});
	return {
		get pieces() {
			return pieces;
		}
	};
}
export default createColorTextState;
