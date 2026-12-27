import type { SVGAttributes } from 'svelte/elements';
import type { ColorImpressionQuality } from '$stylist/color/type/alias/color-impression-quality';
import type { ComputeIntersectAll } from '$stylist/theme/type/compute/intersect-all';

export interface RecipeColorImpression extends ComputeIntersectAll<[SVGAttributes<SVGSVGElement>]> {
	quality?: ColorImpressionQuality;
}
