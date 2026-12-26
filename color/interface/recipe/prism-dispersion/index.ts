import type { SVGAttributes } from 'svelte/elements';
import type { ComputeIntersectAll } from '$stylist/theme/type/compute/intersect-all';

export interface RecipePrismDispersion extends ComputeIntersectAll<[SVGAttributes<SVGSVGElement>]> {
	/** How many times the dispersion of real glass is exaggerated, from 1 to 10. */
	spread?: number;
}
