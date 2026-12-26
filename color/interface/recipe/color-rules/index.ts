import type { HTMLAttributes } from 'svelte/elements';
import type { ComputeIntersectAll } from '$stylist/theme/type/compute/intersect-all';

export interface RecipeColorRules extends ComputeIntersectAll<[HTMLAttributes<HTMLOListElement>]> {
	/** Keys of the rules to show; all of them by default. */
	rules?: readonly string[];
}
