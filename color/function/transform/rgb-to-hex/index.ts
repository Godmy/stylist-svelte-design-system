import type { ColorRgb } from '$stylist/color/type/object/color-rgb';

/** `#rrggbb` of the channels, rounded and clamped to 0–255. */
export function transformRgbToHex({ red, green, blue }: ColorRgb): string {
	return `#${[red, green, blue]
		.map((channel) =>
			Math.round(Math.min(Math.max(channel, 0), 255))
				.toString(16)
				.padStart(2, '0')
		)
		.join('')}`;
}
