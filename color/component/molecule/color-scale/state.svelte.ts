import { TOKEN_COLOR_SCALE_ACHROMATIC } from '$stylist/color/const/array/color-scale-achromatic';
import { TOKEN_COLOR_SCALE_STEP } from '$stylist/color/const/array/color-scale-step';
import { COLOR_SCALE } from '$stylist/color/const/record/color-scale';
import { resolveColorContrast } from '$stylist/color/function/resolve/color-contrast';
import type { RecipeColorScale } from '$stylist/color/interface/recipe/color-scale';

/** Steps of ColorScale with the designations chosen by its props. */
export function createColorScaleState(getProps: () => RecipeColorScale) {
	const props = $derived(getProps());
	const layers = $derived(props.layers ?? ['name', 'wavelength']);
	const steps = $derived.by(() => {
		const chromatic = TOKEN_COLOR_SCALE_STEP.map((step) => ({ step, chromatic: step }));
		const achromatic = TOKEN_COLOR_SCALE_ACHROMATIC.map((step) => ({ step, chromatic: undefined }));
		return [...chromatic, ...(props.achromatic ? achromatic : [])].map((item) => {
			const entry = COLOR_SCALE[item.step];
			return {
				...item,
				hex: entry.hex,
				ink: resolveColorContrast(entry.hex),
				// Sharps are the black keys of the octave, drawn shorter as in the original.
				short: entry.note?.endsWith('♯') ?? false,
				note: entry.note ?? '',
				vowel: entry[props.script ?? 'cyrillic'] ?? '',
				wavelength: entry.wavelength === undefined ? '' : `${entry.wavelength}`.replace('-', '−')
			};
		});
	});
	return {
		get layers() {
			return layers;
		},
		get steps() {
			return steps;
		}
	};
}
export default createColorScaleState;
