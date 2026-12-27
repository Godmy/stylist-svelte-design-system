import type { SVGAttributes } from 'svelte/elements';
import type { ColorScaleStep } from '$stylist/color/type/alias/color-scale-step';
import type { ComputeIntersectAll } from '$stylist/theme/type/compute/intersect-all';

export interface RecipeColorSolid extends ComputeIntersectAll<[SVGAttributes<SVGSVGElement>]> {
	/** Hue on the right side; its complement is on the left. */
	selected?: ColorScaleStep;
}
