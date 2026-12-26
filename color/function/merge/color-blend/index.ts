import { transformHexToRgb } from '$stylist/color/function/transform/hex-to-rgb';
import { transformRgbToHex } from '$stylist/color/function/transform/rgb-to-hex';

/** Colour moved toward another by a share from 0 to 1, as printed tints are. */
export function mergeColorBlend(from: string, toward: string, share: number): string {
	const start = transformHexToRgb(from);
	const end = transformHexToRgb(toward);
	const mix = (channel: 'red' | 'green' | 'blue') =>
		start[channel] + (end[channel] - start[channel]) * share;
	return transformRgbToHex({ red: mix('red'), green: mix('green'), blue: mix('blue') });
}
