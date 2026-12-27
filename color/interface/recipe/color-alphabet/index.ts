import type { HTMLAttributes } from 'svelte/elements';
import type { ColorTone } from '$stylist/color/type/object/color-tone';
import type { ColorScript } from '$stylist/color/type/alias/color-script';
import type { ComputeIntersectAll } from '$stylist/theme/type/compute/intersect-all';

export interface RecipeColorAlphabet extends ComputeIntersectAll<[HTMLAttributes<HTMLDivElement>]> {
	script?: ColorScript;
	/** Makes the vowels buttons, for example to hear or to write them. */
	onvowel?: (tone: ColorTone) => void;
}
