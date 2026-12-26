import type { HTMLAttributes } from 'svelte/elements';
import type { ComputeIntersectAll } from '$stylist/theme/type/compute/intersect-all';

export interface RecipeColorText extends ComputeIntersectAll<
	[HTMLAttributes<HTMLParagraphElement>]
> {
	/** Mark stress with an acute accent or a capital vowel inside a word. */
	text: string;
	/** Colour the vowels only or whole syllables. */
	mode?: 'vowels' | 'syllables';
	/** Number of the coloured syllable that sounds now. */
	active?: number;
}
