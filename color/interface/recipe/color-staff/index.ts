import type { SVGAttributes } from 'svelte/elements';
import type { ColorMetre } from '$stylist/color/type/object/color-metre';
import type { ColorNote } from '$stylist/color/type/object/color-note';
import type { ColorSystem } from '$stylist/color/type/object/color-system';
import type { ComputeIntersectAll } from '$stylist/theme/type/compute/intersect-all';

export interface RecipeColorStaff extends ComputeIntersectAll<[SVGAttributes<SVGSVGElement>]> {
	/** The melody, or the highest of several voices. */
	notes: readonly ColorNote[];
	/** Voices below it, from the top; each note has its own duration. */
	voices?: readonly (readonly ColorNote[])[];
	/** Metre that gives the bar lines; none without it. */
	metre?: ColorMetre;
	/** Index of the note that sounds now, or one for every voice. */
	active?: number | readonly number[];
	/** What gives the colours of the bands. */
	system?: ColorSystem;
}
