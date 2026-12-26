import { TOKEN_ELECTROMAGNETIC_BAND } from '$stylist/color/const/array/electromagnetic-band';
import { ELECTROMAGNETIC_RANGE } from '$stylist/color/const/record/electromagnetic-range';
import type { RecipeElectromagneticScale } from '$stylist/color/interface/recipe/electromagnetic-scale';

/** Rows and decimal grid of ElectromagneticScale on a logarithmic axis. */
export function createElectromagneticScaleState(getProps: () => RecipeElectromagneticScale) {
	const props = $derived(getProps());
	// 19 decades, from 10⁻⁵ to 10¹⁴ nm, over 570 units after the column of names.
	const position = (nanometres: number) => 140 + (Math.log10(nanometres) + 5) * 30;
	const rows = $derived(
		(props.bands ?? TOKEN_ELECTROMAGNETIC_BAND).map((band, index) => {
			const [min, max] = ELECTROMAGNETIC_RANGE[band];
			return { band, x: position(min), width: position(max) - position(min), y: 34 + index * 26 };
		})
	);
	const decades = Array.from({ length: 20 }, (_, index) => ({
		power: `${index - 5}`.replace('-', '−'),
		x: 140 + index * 30
	}));
	return {
		get rows() {
			return rows;
		},
		get height() {
			return 34 + rows.length * 26;
		},
		get decades() {
			return decades;
		}
	};
}
export default createElectromagneticScaleState;
