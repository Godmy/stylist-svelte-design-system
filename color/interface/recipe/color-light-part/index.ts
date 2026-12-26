import type { HTMLAttributes } from 'svelte/elements';
import type { ColorLightRemark } from '$stylist/color/type/object/color-light-remark';
import type { ComputeIntersectAll } from '$stylist/theme/type/compute/intersect-all';

export interface RecipeColorLightPart extends ComputeIntersectAll<
	[HTMLAttributes<HTMLDivElement>]
> {
	/** Lights that shine together, from the top: `v72 g12` is a colour code and a length. */
	strands: readonly string[];
	/** Colours of the codes. */
	palette: Readonly<Record<string, string>>;
	/** Parts of a bar in which the lengths are measured. */
	division?: number;
	/** Bars in a row. */
	columns?: number;
	remarks?: readonly ColorLightRemark[];
	/** Bars per minute. Slow by default, so that the light does not flicker. */
	tempo?: number;
}
