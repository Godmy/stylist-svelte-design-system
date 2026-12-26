import type { ColorTriple } from '$stylist/color/type/alias/color-triple';
import type { ColorMixture } from '$stylist/color/type/object/color-mixture';

/** Every overlap of three colours, computed with the given mixing rule. */
export function createColorMixture(
	[first, second, third]: ColorTriple,
	merge: (colors: readonly string[]) => string
): ColorMixture {
	return {
		firstSecond: merge([first, second]),
		secondThird: merge([second, third]),
		thirdFirst: merge([third, first]),
		all: merge([first, second, third])
	};
}
