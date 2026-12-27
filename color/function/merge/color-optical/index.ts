import { transformHexToRgb } from '$stylist/color/function/transform/hex-to-rgb';
import { transformLinearToSrgb } from '$stylist/color/function/transform/linear-to-srgb';
import { transformRgbToHex } from '$stylist/color/function/transform/rgb-to-hex';
import { transformSrgbToLinear } from '$stylist/color/function/transform/srgb-to-linear';

/**
 * Optical mixture, as on Maxwell's spinning disc: the mean of the light of the sectors. Shares are
 * the sizes of the sectors, equal when omitted.
 */
export function mergeColorOptical(colors: readonly string[], shares?: readonly number[]): string {
	const parts = colors.map((color, index) => ({
		...transformHexToRgb(color),
		share: shares?.[index] ?? 1
	}));
	const whole = parts.reduce((total, part) => total + part.share, 0) || 1;
	const mean = (channel: 'red' | 'green' | 'blue') =>
		transformLinearToSrgb(
			parts.reduce((total, part) => total + transformSrgbToLinear(part[channel]) * part.share, 0) /
				whole
		);
	return transformRgbToHex({ red: mean('red'), green: mean('green'), blue: mean('blue') });
}
