import type { HTMLTableAttributes } from 'svelte/elements';
import type { ColorNoteAuthor } from '$stylist/color/type/alias/color-note-author';
import type { ComputeIntersectAll } from '$stylist/theme/type/compute/intersect-all';

export interface RecipeColorNoteTable extends ComputeIntersectAll<[HTMLTableAttributes]> {
	authors?: readonly ColorNoteAuthor[];
}
