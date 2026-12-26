import type { HTMLTableAttributes } from 'svelte/elements';
import type { ColorKey } from '$stylist/color/type/alias/color-key';
import type { ColorKeyAuthor } from '$stylist/color/type/alias/color-key-author';
import type { ComputeIntersectAll } from '$stylist/theme/type/compute/intersect-all';

export interface RecipeColorKeyTable extends ComputeIntersectAll<[HTMLTableAttributes]> {
	authors?: readonly ColorKeyAuthor[];
	keys?: readonly ColorKey[];
}
