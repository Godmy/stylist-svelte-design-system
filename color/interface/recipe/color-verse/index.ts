import type { SVGAttributes } from 'svelte/elements';
import type { ColorVerseView } from '$stylist/color/type/alias/color-verse-view';
import type { ComputeIntersectAll } from '$stylist/theme/type/compute/intersect-all';

export interface RecipeColorVerse extends ComputeIntersectAll<[SVGAttributes<SVGSVGElement>]> {
	/** Verse with marked stress: `пУть` or `пу́ть`. Every line of it is a row. */
	text: string;
	/** Language whose digraphs matter for the colours. */
	language?: 'de';
	view?: ColorVerseView;
}
