import type { SVGAttributes } from 'svelte/elements';
import type { ColorNote } from '$stylist/color/type/object/color-note';
import type { ComputeIntersectAll } from '$stylist/theme/type/compute/intersect-all';

export interface RecipeColorSignScore extends ComputeIntersectAll<[SVGAttributes<SVGSVGElement>]> {
	notes: readonly ColorNote[];
	/** Index of the note that sounds now. */
	active?: number;
}
