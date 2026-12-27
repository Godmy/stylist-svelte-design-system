import { COLOR_SCALE } from '$stylist/color/const/record/color-scale';
import { resolveColorComplement } from '$stylist/color/function/resolve/color-complement';
import { transformHexToOklch } from '$stylist/color/function/transform/hex-to-oklch';
import { transformOklchToHex } from '$stylist/color/function/transform/oklch-to-hex';
import type { RecipeColorSolid } from '$stylist/color/interface/recipe/color-solid';

/** Cells of ColorSolid that a screen can show: lightness goes up, saturation from the axis. */
export function createColorSolidState(getProps: () => RecipeColorSolid) {
	const props = $derived(getProps());
	const selected = $derived(props.selected ?? 'blue');
	const complement = $derived(resolveColorComplement(selected));
	const cells = $derived.by(() => {
		const right = transformHexToOklch(COLOR_SCALE[selected].hex).hue;
		const left = transformHexToOklch(COLOR_SCALE[complement].hex).hue;
		return Array.from({ length: 10 }, (_, row) =>
			Array.from({ length: 19 }, (__, column) => {
				const step = column - 9;
				const hex = transformOklchToHex({
					lightness: 0.97 - row * 0.09,
					chroma: Math.abs(step) * 0.032,
					hue: step < 0 ? left : right
				});
				return hex ? [{ key: `${row} ${step}`, hex, x: step * 20 - 9.5, y: row * 18 }] : [];
			}).flat()
		).flat();
	});
	return {
		get complement() {
			return complement;
		},
		get cells() {
			return cells;
		}
	};
}
export default createColorSolidState;
