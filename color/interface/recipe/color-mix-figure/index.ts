import type { SVGAttributes } from 'svelte/elements';
import type { ColorTriple } from '$stylist/color/type/alias/color-triple';
import type { ColorMixture } from '$stylist/color/type/object/color-mixture';
import type { ComputeIntersectAll } from '$stylist/theme/type/compute/intersect-all';

export interface RecipeColorMixFigure extends ComputeIntersectAll<[SVGAttributes<SVGSVGElement>]> {
	colors: ColorTriple;
	mixture: ColorMixture;
	/** Accessible name of the figure. */
	label: string;
	/** Colour behind the circles: darkness for light, paper for paint. */
	surface: string;
}
