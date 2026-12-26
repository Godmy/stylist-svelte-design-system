import type { HTMLAttributes } from 'svelte/elements';
import type { ComputeIntersectAll } from '$stylist/theme/type/compute/intersect-all';

export interface RecipeSpectrumBand extends ComputeIntersectAll<[HTMLAttributes<HTMLDivElement>]> {
	/** Nanometres. */
	min?: number;
	max?: number;
	/** Wavelengths labelled on the axis; the borders of the areas in `bands` mode. */
	marks?: readonly number[];
	mode?: 'continuous' | 'bands';
}
