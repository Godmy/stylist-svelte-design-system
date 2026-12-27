import type { SVGAttributes } from 'svelte/elements';
import type { ColorNote } from '$stylist/color/type/object/color-note';
import type { ColorSystem } from '$stylist/color/type/object/color-system';
import type { ComputeIntersectAll } from '$stylist/theme/type/compute/intersect-all';

export interface RecipeColorSpiral extends ComputeIntersectAll<[SVGAttributes<SVGSVGElement>]> {
	notes: readonly ColorNote[];
	/** Index of the note that sounds now. */
	active?: number;
	system?: ColorSystem;
}
