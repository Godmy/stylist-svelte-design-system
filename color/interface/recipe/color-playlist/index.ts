import type { HTMLAttributes } from 'svelte/elements';
import type { ColorWork } from '$stylist/color/type/object/color-work';
import type { ComputeIntersectAll } from '$stylist/theme/type/compute/intersect-all';

export interface RecipeColorPlaylist extends ComputeIntersectAll<[HTMLAttributes<HTMLElement>]> {
	/** Pieces to choose from; our pieces for the New Year by default. */
	works?: Readonly<Record<string, ColorWork>>;
}
