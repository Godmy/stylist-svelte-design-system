import type { HTMLAttributes } from 'svelte/elements';
import type { ColorMode } from '$stylist/color/type/alias/color-mode';
import type { ColorScaleStep } from '$stylist/color/type/alias/color-scale-step';
import type { ComputeIntersectAll } from '$stylist/theme/type/compute/intersect-all';

export interface RecipeColorKeyScale extends ComputeIntersectAll<[HTMLAttributes<HTMLDivElement>]> {
	tonic: ColorScaleStep;
	mode?: ColorMode;
}
