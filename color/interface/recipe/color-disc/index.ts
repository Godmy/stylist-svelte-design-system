import type { HTMLAttributes } from 'svelte/elements';
import type { ComputeIntersectAll } from '$stylist/theme/type/compute/intersect-all';

export interface RecipeColorDisc extends ComputeIntersectAll<[HTMLAttributes<HTMLDivElement>]> {
	/** Colours of the sectors as `#rrggbb`. */
	colors: readonly string[];
	/** Sizes of the sectors, equal when omitted. */
	shares?: readonly number[];
	/** Shows the mixture instead of the sectors. Bindable. */
	spinning?: boolean;
}
