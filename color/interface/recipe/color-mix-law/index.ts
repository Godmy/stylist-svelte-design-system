import type { HTMLAttributes } from 'svelte/elements';
import type { ComputeIntersectAll } from '$stylist/theme/type/compute/intersect-all';

export interface RecipeColorMixLaw extends ComputeIntersectAll<[HTMLAttributes<HTMLElement>]> {
	/** Number of the law of optical mixing. */
	law?: 1 | 2 | 3;
}
