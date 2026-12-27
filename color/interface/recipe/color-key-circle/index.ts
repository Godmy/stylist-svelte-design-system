import type { HTMLAttributes } from 'svelte/elements';
import type { ColorMode } from '$stylist/color/type/alias/color-mode';
import type { ColorScaleStep } from '$stylist/color/type/alias/color-scale-step';
import type { ComputeIntersectAll } from '$stylist/theme/type/compute/intersect-all';

export interface RecipeColorKeyCircle extends ComputeIntersectAll<
	[HTMLAttributes<HTMLDivElement>]
> {
	/** First note of the chosen key. Bindable. */
	tonic?: ColorScaleStep;
	/** Mode of the chosen key. Bindable. */
	mode?: ColorMode;
	/** Called when a key is chosen, for example to sound its chord. */
	onkey?: (tonic: ColorScaleStep, mode: ColorMode) => void;
}
