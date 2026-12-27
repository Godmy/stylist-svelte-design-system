import type { HTMLAttributes } from 'svelte/elements';
import type { ComputeIntersectAll } from '$stylist/theme/type/compute/intersect-all';

export interface RecipeColorRow extends ComputeIntersectAll<[HTMLAttributes<HTMLDivElement>]> {
	/** Scale of sixteen steps with pairs or Gidoni's console of twenty-four colours. */
	palette?: 'sixteen' | 'console';
}
