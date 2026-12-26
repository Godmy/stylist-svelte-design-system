import type { SVGAttributes } from 'svelte/elements';
import type { ColorScaleStep } from '$stylist/color/type/alias/color-scale-step';
import type { ComputeIntersectAll } from '$stylist/theme/type/compute/intersect-all';

export interface RecipeColorHatch extends ComputeIntersectAll<[SVGAttributes<SVGSVGElement>]> {
	step: ColorScaleStep;
	/** Fill the tile with the colour of the step under the hatching. */
	tinted?: boolean;
	/** Hide from assistive technology when the colour is named nearby. */
	decorative?: boolean;
}
