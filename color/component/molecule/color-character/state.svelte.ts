import { COLOR_CHARACTER } from '$stylist/color/const/record/color-character';
import { createColorRingSegment } from '$stylist/color/function/create/color-ring-segment';
import type { RecipeColorCharacter } from '$stylist/color/interface/recipe/color-character';

/** Places of ColorCharacter with their labels, and the pair of opposites. */
export function createColorCharacterState(getProps: () => RecipeColorCharacter) {
	const props = $derived(getProps());
	const colors = $derived(COLOR_CHARACTER[props.system ?? 'yuryev']);
	// The circles have different sizes: a place kept from the bigger one may not exist here.
	const selected = $derived((props.selected ?? 0) % colors.length);
	const places = $derived(
		colors.map((color, index) => {
			const angle = (index / colors.length) * 2 * Math.PI;
			const side = Math.sin(angle);
			return {
				...color,
				path: createColorRingSegment(index, colors.length, 44, 90),
				x: 97 * side,
				y: -101 * Math.cos(angle),
				anchor:
					Math.abs(side) < 0.1
						? ('middle' as const)
						: side > 0
							? ('start' as const)
							: ('end' as const)
			};
		})
	);
	return {
		get places() {
			return places;
		},
		get selected() {
			return selected;
		},
		get opposite() {
			return (selected + colors.length / 2) % colors.length;
		}
	};
}
export default createColorCharacterState;
