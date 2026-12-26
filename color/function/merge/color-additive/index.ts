import { transformHexToRgb } from '$stylist/color/function/transform/hex-to-rgb';
import { transformLinearToSrgb } from '$stylist/color/function/transform/linear-to-srgb';
import { transformRgbToHex } from '$stylist/color/function/transform/rgb-to-hex';
import { transformSrgbToLinear } from '$stylist/color/function/transform/srgb-to-linear';

/** Mixture of light beams: intensities of every channel add up until the channel is full. */
export function mergeColorAdditive(colors: readonly string[]): string {
	const parts = colors.map(transformHexToRgb);
	const sum = (channel: 'red' | 'green' | 'blue') =>
		transformLinearToSrgb(
			parts.reduce((total, part) => total + transformSrgbToLinear(part[channel]), 0)
		);
	return transformRgbToHex({ red: sum('red'), green: sum('green'), blue: sum('blue') });
}
