import type { SVGAttributes } from 'svelte/elements';
import type { ComputeIntersectAll } from '$stylist/theme/type/compute/intersect-all';

export interface RecipeColorVisionModel extends ComputeIntersectAll<
	[SVGAttributes<SVGSVGElement>]
> {
	/** Young and Helmholtz, Hering, or both stages together. */
	model?: 'trichromatic' | 'opponent' | 'staged';
}
