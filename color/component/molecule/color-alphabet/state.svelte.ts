import { TOKEN_COLOR_VOWEL_PAIR } from '$stylist/color/const/array/color-vowel-pair';
import { COLOR_SCALE } from '$stylist/color/const/record/color-scale';
import type { RecipeColorAlphabet } from '$stylist/color/interface/recipe/color-alphabet';
import type { ColorScaleStep } from '$stylist/color/type/alias/color-scale-step';

/** Rows of ColorAlphabet: plain vowels, iotated ones and, in Cyrillic, the weak о and е. */
export function createColorAlphabetState(getProps: () => RecipeColorAlphabet) {
	const props = $derived(getProps());
	const rows = $derived.by(() => {
		const script = props.script ?? 'cyrillic';
		const cell = (step: ColorScaleStep) => ({ step, letter: COLOR_SCALE[step][script] });
		return [
			{ kind: 'plain' as const, cells: TOKEN_COLOR_VOWEL_PAIR.map(([plain]) => cell(plain)) },
			{ kind: 'iotated' as const, cells: TOKEN_COLOR_VOWEL_PAIR.map(([, soft]) => cell(soft)) },
			...(script === 'cyrillic'
				? [
						{
							kind: 'weak' as const,
							cells: [
								{ step: 'orange' as const, letter: 'о' },
								{ step: 'emerald' as const, letter: 'е' }
							]
						}
					]
				: [])
		];
	});
	return {
		get rows() {
			return rows;
		}
	};
}
export default createColorAlphabetState;
