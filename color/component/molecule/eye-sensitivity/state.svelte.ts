import { EYE_SENSITIVITY } from '$stylist/color/const/record/eye-sensitivity';
import { createSmoothPath } from '$stylist/color/function/create/smooth-path';
import type { RecipeEyeSensitivity } from '$stylist/color/interface/recipe/eye-sensitivity';

/** Curves and axis of EyeSensitivity: 380–700 nm over 480 units, 0–1 over 180 units. */
export function createEyeSensitivityState(getProps: () => RecipeEyeSensitivity) {
	const props = $derived(getProps());
	const position = (wavelength: number) => 20 + ((wavelength - 380) / 320) * 480;
	const curves = $derived(
		(['photopic', 'scotopic'] as const)
			.filter((kind) => (props.vision ?? 'both') === 'both' || props.vision === kind)
			.map((kind) => ({
				kind,
				path: createSmoothPath(
					EYE_SENSITIVITY[kind].map(([wavelength, value]) => ({
						x: position(wavelength),
						y: 195 - value * 180
					}))
				)
			}))
	);
	const ticks = [400, 450, 500, 550, 600, 650, 700].map((value) => ({ value, x: position(value) }));
	return {
		get curves() {
			return curves;
		},
		get ticks() {
			return ticks;
		}
	};
}
export default createEyeSensitivityState;
