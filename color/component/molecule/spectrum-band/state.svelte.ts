import { TOKEN_SPECTRUM_MARK } from '$stylist/color/const/array/spectrum-mark';
import { createSpectrumGradient } from '$stylist/color/function/create/spectrum-gradient';
import type { RecipeSpectrumBand } from '$stylist/color/interface/recipe/spectrum-band';

/** Range, gradient and axis marks of SpectrumBand. */
export function createSpectrumBandState(getProps: () => RecipeSpectrumBand) {
	const props = $derived(getProps());
	const min = $derived(Math.min(props.min ?? 400, props.max ?? 780));
	const max = $derived(Math.max(props.min ?? 400, props.max ?? 780, min + 1));
	const wavelengths = $derived(props.marks ?? TOKEN_SPECTRUM_MARK);
	const marks = $derived(
		wavelengths
			.filter((value, index, all) => value >= min && value <= max && all.indexOf(value) === index)
			.sort((a, b) => a - b)
			.map((value) => ({ value, position: ((value - min) / (max - min)) * 100 }))
	);
	const gradient = $derived(
		createSpectrumGradient(min, max, props.mode === 'bands' ? wavelengths : [])
	);
	return {
		get min() {
			return min;
		},
		get max() {
			return max;
		},
		get marks() {
			return marks;
		},
		get gradient() {
			return gradient;
		}
	};
}
export default createSpectrumBandState;
