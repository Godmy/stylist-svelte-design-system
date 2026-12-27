import type { HTMLAttributes } from 'svelte/elements';
import type { ColorScaleStep } from '$stylist/color/type/alias/color-scale-step';
import type { ComputeIntersectAll } from '$stylist/theme/type/compute/intersect-all';

export interface RecipeColorAtlas extends ComputeIntersectAll<[HTMLAttributes<HTMLElement>]> {
	/** Colour that the linked figures show. Bindable. */
	selected?: ColorScaleStep;
}
