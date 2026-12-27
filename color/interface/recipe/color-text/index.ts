import type { HTMLAttributes } from 'svelte/elements';
import type { ColorVowelAuthor } from '$stylist/color/type/alias/color-vowel-author';
import type { ComputeIntersectAll } from '$stylist/theme/type/compute/intersect-all';

export interface RecipeColorText extends ComputeIntersectAll<
	[HTMLAttributes<HTMLParagraphElement>]
> {
	/** Mark stress with an acute accent or a capital vowel inside a word. */
	text: string;
	/** Colour the vowels only or whole syllables. */
	mode?: 'vowels' | 'syllables';
	/** Whose colours of letters to use; Yuryev's when omitted. */
	author?: ColorVowelAuthor;
	/** Language whose digraphs matter for the colours. */
	language?: 'de';
	/** Number of the coloured syllable that sounds now. */
	active?: number;
}
