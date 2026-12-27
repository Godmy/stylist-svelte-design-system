import { COLOR_SCALE } from '$stylist/color/const/record/color-scale';
import { resolveKeyScale } from '$stylist/color/function/resolve/key-scale';
import type { RecipeColorAtlas } from '$stylist/color/interface/recipe/color-atlas';

/** Palette of ColorAtlas: the seven colours of the key that begins with the chosen one. */
export function createColorAtlasState(getProps: () => RecipeColorAtlas) {
	const props = $derived(getProps());
	const palette = $derived(
		resolveKeyScale(props.selected ?? 'scarlet').map((step) => COLOR_SCALE[step].hex)
	);
	return {
		get palette() {
			return palette;
		}
	};
}
export default createColorAtlasState;
