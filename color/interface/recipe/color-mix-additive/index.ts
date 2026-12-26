import type { SVGAttributes } from 'svelte/elements';
import type { ColorTriple } from '$stylist/color/type/alias/color-triple';
import type { ComputeIntersectAll } from '$stylist/theme/type/compute/intersect-all';

export interface RecipeColorMixAdditive extends ComputeIntersectAll<
	[SVGAttributes<SVGSVGElement>]
> {
	/** Light beams as `#rgb` or `#rrggbb`. */
	colors?: ColorTriple;
}
