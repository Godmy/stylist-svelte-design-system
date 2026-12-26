import { transformHexToRgb } from '$stylist/color/function/transform/hex-to-rgb';
import { transformLinearToSrgb } from '$stylist/color/function/transform/linear-to-srgb';
import { transformRgbToHex } from '$stylist/color/function/transform/rgb-to-hex';
import { transformSrgbToLinear } from '$stylist/color/function/transform/srgb-to-linear';

/**
 * Mixture of transparent paint layers on white: every layer keeps its share of the light, so the
 * channels multiply. An ideal model; real pigments turn greyer.
 */
export function mergeColorSubtractive(colors: readonly string[]): string {
	const parts = colors.map(transformHexToRgb);
	const product = (channel: 'red' | 'green' | 'blue') =>
		transformLinearToSrgb(
			parts.reduce((total, part) => total * transformSrgbToLinear(part[channel]), 1)
		);
	return transformRgbToHex({
		red: product('red'),
		green: product('green'),
		blue: product('blue')
	});
}
