import type { HTMLAttributes } from 'svelte/elements';
import type { ColorScaleStep } from '$stylist/color/type/alias/color-scale-step';
import type { ColorNote } from '$stylist/color/type/object/color-note';
import type { ColorSystem } from '$stylist/color/type/object/color-system';
import type { ComputeIntersectAll } from '$stylist/theme/type/compute/intersect-all';

export interface RecipeColorMelody extends ComputeIntersectAll<[HTMLAttributes<HTMLOListElement>]> {
	notes: readonly ColorNote[];
	/** Index of the note that sounds now. */
	active?: number;
	/** What gives the colours of the notes. */
	system?: ColorSystem;
	/** Steps of the chosen key; other notes are marked. */
	scale?: readonly ColorScaleStep[];
}
