import type { HTMLAttributes } from 'svelte/elements';
import type { EyePart } from '$stylist/color/type/alias/eye-part';
import type { ComputeIntersectAll } from '$stylist/theme/type/compute/intersect-all';

export interface RecipeEyeDiagram extends ComputeIntersectAll<[HTMLAttributes<HTMLDivElement>]> {
	/** Parts to number and name. */
	parts?: readonly EyePart[];
}
