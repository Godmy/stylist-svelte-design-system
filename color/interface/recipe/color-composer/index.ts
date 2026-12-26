import type { HTMLAttributes } from 'svelte/elements';
import type { ColorKey } from '$stylist/color/type/alias/color-key';
import type { ComputeIntersectAll } from '$stylist/theme/type/compute/intersect-all';

export interface RecipeColorComposer extends ComputeIntersectAll<[HTMLAttributes<HTMLDivElement>]> {
	/** Verse to turn into a melody. Bindable. */
	text?: string;
	/** Melody such as `C4 F#4:2 -:1`; written by the composer, may be edited. Bindable. */
	notation?: string;
	/** Beats per minute. Bindable. */
	tempo?: number;
	/** Major key whose palette is kept to, or none. Bindable. */
	key?: ColorKey | '';
}
