import type { HTMLAttributes } from 'svelte/elements';
import type { ColorScaleStep } from '$stylist/color/type/alias/color-scale-step';
import type { ColorSystem } from '$stylist/color/type/object/color-system';
import type { ColorTone } from '$stylist/color/type/object/color-tone';
import type { ComputeIntersectAll } from '$stylist/theme/type/compute/intersect-all';

export interface RecipeColorKeyboard extends ComputeIntersectAll<[HTMLAttributes<HTMLDivElement>]> {
	/** Octaves from left to right; 4 holds the A of 440 Hz. */
	octaves?: readonly number[];
	/** Keys shown as pressed. */
	active?: readonly ColorTone[];
	/** Steps of the chosen key; the others are dimmed but still play. */
	scale?: readonly ColorScaleStep[];
	/** What gives the colours of the keys. */
	system?: ColorSystem;
	onnote?: (tone: ColorTone) => void;
}
