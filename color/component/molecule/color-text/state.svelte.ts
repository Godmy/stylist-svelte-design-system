import { resolveColorContrast } from '$stylist/color/function/resolve/color-contrast';
import { resolveLetterColor } from '$stylist/color/function/resolve/letter-color';
import { resolveSyllableColor } from '$stylist/color/function/resolve/syllable-color';
import { transformTextToSyllables } from '$stylist/color/function/transform/text-to-syllables';
import type { RecipeColorText } from '$stylist/color/interface/recipe/color-text';

/** Pieces of ColorText with their colours; coloured syllables are numbered as they sound. */
export function createColorTextState(getProps: () => RecipeColorText) {
	const props = $derived(getProps());
	const pieces = $derived.by(() => {
		let order = 0;
		return transformTextToSyllables(props.text, props.language).map((syllable) => {
			const hex =
				props.author && props.author !== 'yuryev'
					? resolveLetterColor(syllable.vowel.replace('\u0301', ''), props.author)
					: resolveSyllableColor(syllable);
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
