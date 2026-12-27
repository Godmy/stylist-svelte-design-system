import type { HTMLAttributes } from 'svelte/elements';
import type { ColorScaleLayer } from '$stylist/color/type/alias/color-scale-layer';
import type { ColorScript } from '$stylist/color/type/alias/color-script';
import type { ComputeIntersectAll } from '$stylist/theme/type/compute/intersect-all';

export interface RecipeColorScale extends ComputeIntersectAll<[HTMLAttributes<HTMLUListElement>]> {
	/** Designations to show; the name always stays available to assistive technology. */
	layers?: readonly ColorScaleLayer[];
	/** Add black, gray and white. */
	achromatic?: boolean;
	/** Alphabet of the vowels. */
	script?: ColorScript;
}
