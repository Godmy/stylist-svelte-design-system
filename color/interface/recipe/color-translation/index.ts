import type { HTMLAttributes } from 'svelte/elements';
import type { ComputeIntersectAll } from '$stylist/theme/type/compute/intersect-all';

export interface RecipeColorTranslation extends ComputeIntersectAll<
	[HTMLAttributes<HTMLDivElement>]
> {
	/** Poem whose vowels give the colours; mark stress as in ColorText. */
	original: string;
	/** Its translation, line against line. */
	translation: string;
}
