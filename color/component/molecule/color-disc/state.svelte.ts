import { mergeColorOptical } from '$stylist/color/function/merge/color-optical';
import type { RecipeColorDisc } from '$stylist/color/interface/recipe/color-disc';

/** Sectors of ColorDisc as a conic gradient and the colour they melt into. */
export function createColorDiscState(getProps: () => RecipeColorDisc) {
	const props = $derived(getProps());
	const gradient = $derived.by(() => {
		const shares = props.colors.map((_, index) => props.shares?.[index] ?? 1);
		const whole = shares.reduce((total, share) => total + share, 0) || 1;
		let start = 0;
		const stops = props.colors.map((color, index) => {
			const end = start + (shares[index] / whole) * 100;
			const stop = `${color} ${start.toFixed(2)}% ${end.toFixed(2)}%`;
			start = end;
			return stop;
		});
		return `conic-gradient(${stops.join(', ')})`;
	});
	return {
		get gradient() {
			return gradient;
		},
		get result() {
			return mergeColorOptical(props.colors, props.shares);
		}
	};
}
export default createColorDiscState;
