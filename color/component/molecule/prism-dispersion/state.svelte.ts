import { createPrismRay } from '$stylist/color/function/create/prism-ray';
import { transformWavelengthToHex } from '$stylist/color/function/transform/wavelength-to-hex';
import type { RecipePrismDispersion } from '$stylist/color/interface/recipe/prism-dispersion';

/** Coloured wedges of PrismDispersion between neighbouring wavelengths. */
export function createPrismDispersionState(getProps: () => RecipePrismDispersion) {
	const props = $derived(getProps());
	const spread = $derived(Math.min(Math.max(props.spread ?? 6, 1), 10));
	const rays = $derived(
		Array.from({ length: 31 }, (_, index) => 400 + index * 10).flatMap((wavelength) => {
			const ray = createPrismRay(wavelength, spread, 450);
			return ray ? [{ wavelength, ...ray }] : [];
		})
	);
	const wedges = $derived(
		rays.slice(1).map((ray, index) => {
			const previous = rays[index];
			const point = ({ x, y }: { x: number; y: number }) => `${x.toFixed(2)} ${y.toFixed(2)}`;
			return {
				wavelength: ray.wavelength,
				hex: transformWavelengthToHex(ray.wavelength - 5),
				path: `M${point(ray.entry)}L${point(previous.exit)}L${point(previous.end)}L${point(ray.end)}L${point(ray.exit)}Z`
			};
		})
	);
	return {
		get wedges() {
			return wedges;
		},
		get violet() {
			return rays[0].end;
		},
		get red() {
			return rays[rays.length - 1].end;
		}
	};
}
export default createPrismDispersionState;
