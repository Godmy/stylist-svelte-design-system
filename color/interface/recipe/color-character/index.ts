import type { HTMLAttributes } from 'svelte/elements';
import type { ColorCharacterSystem } from '$stylist/color/type/alias/color-character-system';
import type { ComputeIntersectAll } from '$stylist/theme/type/compute/intersect-all';

export interface RecipeColorCharacter extends ComputeIntersectAll<
	[HTMLAttributes<HTMLDivElement>]
> {
	system?: ColorCharacterSystem;
	/** Place of the chosen colour, clockwise from the top. Bindable. */
	selected?: number;
}
