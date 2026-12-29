import type { SVGAttributes } from 'svelte/elements';
import type { ColorMetre } from '$stylist/color/type/object/color-metre';
import type { ColorNote } from '$stylist/color/type/object/color-note';
import type { ComputeIntersectAll } from '$stylist/theme/type/compute/intersect-all';

export interface RecipeColorSignScore extends ComputeIntersectAll<[SVGAttributes<SVGSVGElement>]> {
	notes: readonly ColorNote[];
	/** Metre that gives the bar lines; none without it. */
	metre?: ColorMetre;
	/** Index of the note that sounds now. */
	active?: number;
}
