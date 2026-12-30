import type { HTMLAttributes } from 'svelte/elements';
import type { ColorCatalog } from '$stylist/color/type/alias/color-catalog';
import type { ColorWork } from '$stylist/color/type/object/color-work';
import type { ComputeIntersectAll } from '$stylist/theme/type/compute/intersect-all';

export interface RecipeColorPlaylist extends ComputeIntersectAll<[HTMLAttributes<HTMLElement>]> {
	/** Open catalogue of our pieces. Bindable. */
	catalog?: ColorCatalog;
	/** Pieces to choose from instead of the catalogues. */
	works?: Readonly<Record<string, ColorWork>>;
}
