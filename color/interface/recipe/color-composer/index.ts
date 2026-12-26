import type { HTMLAttributes } from 'svelte/elements';
import type { ColorKey } from '$stylist/color/type/alias/color-key';
import type { ColorWork } from '$stylist/color/type/object/color-work';
import type { ComputeIntersectAll } from '$stylist/theme/type/compute/intersect-all';

export interface RecipeColorComposer extends ComputeIntersectAll<[HTMLAttributes<HTMLDivElement>]> {
	/** Verse to turn into a melody. Bindable. */
	text?: string;
	/** Melody such as `C4 F#4:2 -:1 C4+E4+G4[la]`; written by the composer, may be edited. Bindable. */
	notation?: string;
	/** Works offered as examples; those of Yuryev's filmstrip by default. */
	works?: Readonly<Record<string, ColorWork>>;
	/** Beats per minute. Bindable. */
	tempo?: number;
	/** Major key whose palette is kept to, or none. Bindable. */
	key?: ColorKey | '';
}
