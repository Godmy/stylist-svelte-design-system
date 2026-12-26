import type { SVGAttributes } from 'svelte/elements';
import type { ElectromagneticBand } from '$stylist/color/type/alias/electromagnetic-band';
import type { ComputeIntersectAll } from '$stylist/theme/type/compute/intersect-all';

export interface RecipeElectromagneticScale extends ComputeIntersectAll<
	[SVGAttributes<SVGSVGElement>]
> {
	bands?: readonly ElectromagneticBand[];
}
