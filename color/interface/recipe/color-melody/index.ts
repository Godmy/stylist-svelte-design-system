import type { HTMLAttributes } from 'svelte/elements';
import type { ColorScaleStep } from '$stylist/color/type/alias/color-scale-step';
import type { ColorMetre } from '$stylist/color/type/object/color-metre';
import type { ColorNote } from '$stylist/color/type/object/color-note';
import type { ColorSystem } from '$stylist/color/type/object/color-system';
import type { ComputeIntersectAll } from '$stylist/theme/type/compute/intersect-all';

export interface RecipeColorMelody extends ComputeIntersectAll<[HTMLAttributes<HTMLOListElement>]> {
	/** The melody, or the highest of several voices. */
	notes: readonly ColorNote[];
	/** Voices below it, from the top; each note has its own duration. */
	voices?: readonly (readonly ColorNote[])[];
	/** Metre that gives the bar lines; none without it. */
	metre?: ColorMetre;
	/** Index of the note that sounds now, or one for every voice. */
	active?: number | readonly number[];
	/** What gives the colours of the notes. */
	system?: ColorSystem;
	/** Steps of the chosen key; other notes are marked. */
	scale?: readonly ColorScaleStep[];
}
