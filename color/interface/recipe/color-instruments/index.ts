import type { HTMLAttributes } from 'svelte/elements';
import type { ColorEnsemble } from '$stylist/color/type/alias/color-ensemble';
import type { ColorInstrument } from '$stylist/color/type/alias/color-instrument';
import type { ComputeIntersectAll } from '$stylist/theme/type/compute/intersect-all';

export interface RecipeColorInstruments extends ComputeIntersectAll<
	[HTMLAttributes<HTMLDivElement>]
> {
	/** Instruments of every voice. Bindable. */
	instruments?: ColorEnsemble;
	/** How many voices the melody has. */
	voices?: number;
	/** Instruments the piece was written for; a button brings them back. */
	suggested?: ColorEnsemble;
	/** Called with an instrument that has just been added, to let it be heard. */
	oninstrument?: (instrument: ColorInstrument) => void;
}
