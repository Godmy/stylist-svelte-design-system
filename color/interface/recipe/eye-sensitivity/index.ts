import type { HTMLAttributes } from 'svelte/elements';
import type { ComputeIntersectAll } from '$stylist/theme/type/compute/intersect-all';

export interface RecipeEyeSensitivity extends ComputeIntersectAll<
	[HTMLAttributes<HTMLDivElement>]
> {
	/** Curves to draw. */
	vision?: 'both' | 'photopic' | 'scotopic';
}
