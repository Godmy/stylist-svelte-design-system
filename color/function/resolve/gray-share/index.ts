import { mergeColorOptical } from '$stylist/color/function/merge/color-optical';
import { transformHexToOklch } from '$stylist/color/function/transform/hex-to-oklch';

/**
 * Share of the first colour, from 0 to 1, at which its optical mixture with the second one is the
 * closest to gray, in steps of one hundredth.
 */
export function resolveGrayShare(first: string, second: string): number {
	const chroma = (share: number) =>
		transformHexToOklch(mergeColorOptical([first, second], [share, 1 - share])).chroma;
	return Array.from({ length: 101 }, (_, index) => index / 100).reduce((best, share) =>
		chroma(share) < chroma(best) ? share : best
	);
}
