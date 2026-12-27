import type { SVGAttributes } from 'svelte/elements';
import type { ColorMode } from '$stylist/color/type/alias/color-mode';
import type { ColorScaleStep } from '$stylist/color/type/alias/color-scale-step';
import type { ComputeIntersectAll } from '$stylist/theme/type/compute/intersect-all';

export interface RecipeColorChord extends ComputeIntersectAll<[SVGAttributes<SVGSVGElement>]> {
	root: ColorScaleStep;
	mode?: ColorMode;
	/** 0 is the root position, 1 the sixth chord, 2 the six-four chord. */
	inversion?: 0 | 1 | 2;
	/** `nested` puts the bass outside (frame 79), `layers` puts it at the bottom (frame 78). */
	view?: 'nested' | 'layers';
	/** Leaves the chord to the text around it. */
	decorative?: boolean;
}
