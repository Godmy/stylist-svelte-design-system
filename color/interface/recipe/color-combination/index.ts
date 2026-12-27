import type { HTMLAttributes } from 'svelte/elements';
import type { ColorScaleStep } from '$stylist/color/type/alias/color-scale-step';
import type { ComputeIntersectAll } from '$stylist/theme/type/compute/intersect-all';

export interface RecipeColorCombination extends ComputeIntersectAll<
	[HTMLAttributes<HTMLDivElement>]
> {
	/** Colour to combine. Bindable. */
	selected?: ColorScaleStep;
}
