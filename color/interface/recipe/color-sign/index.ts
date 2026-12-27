import type { SVGAttributes } from 'svelte/elements';
import type { ColorScaleStep } from '$stylist/color/type/alias/color-scale-step';
import type { ComputeIntersectAll } from '$stylist/theme/type/compute/intersect-all';

export interface RecipeColorSign extends ComputeIntersectAll<[SVGAttributes<SVGSVGElement>]> {
	step: ColorScaleStep;
	/** Hide from assistive technology when the colour is named nearby. */
	decorative?: boolean;
	/** Solid sign, as short notes are written in table 28a. */
	filled?: boolean;
}
