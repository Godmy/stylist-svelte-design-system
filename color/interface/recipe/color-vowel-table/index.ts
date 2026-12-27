import type { HTMLTableAttributes } from 'svelte/elements';
import type { ColorVowelAuthor } from '$stylist/color/type/alias/color-vowel-author';
import type { ComputeIntersectAll } from '$stylist/theme/type/compute/intersect-all';

export interface RecipeColorVowelTable extends ComputeIntersectAll<[HTMLTableAttributes]> {
	authors?: readonly ColorVowelAuthor[];
}
