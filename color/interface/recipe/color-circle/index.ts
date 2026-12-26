import type { HTMLAttributes } from 'svelte/elements';
import type { ColorScaleStep } from '$stylist/color/type/alias/color-scale-step';
import type { ComputeIntersectAll } from '$stylist/theme/type/compute/intersect-all';

export interface RecipeColorCircle extends ComputeIntersectAll<[HTMLAttributes<HTMLDivElement>]> {
	/** Selected step; its complement is shown opposite. Bindable. */
	selected?: ColorScaleStep;
	/** Neighbours are a semitone (`chromatic`) or a fifth (`fifths`) apart. */
	order?: 'chromatic' | 'fifths';
	/** Mark on every segment. */
	mark?: 'none' | 'sign' | 'note';
}
