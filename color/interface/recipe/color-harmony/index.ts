import type { HTMLAttributes } from 'svelte/elements';
import type { ColorHarmonyAuthor } from '$stylist/color/type/alias/color-harmony-author';
import type { ComputeIntersectAll } from '$stylist/theme/type/compute/intersect-all';

export interface RecipeColorHarmony extends ComputeIntersectAll<[HTMLAttributes<HTMLElement>]> {
	author: ColorHarmonyAuthor;
}
