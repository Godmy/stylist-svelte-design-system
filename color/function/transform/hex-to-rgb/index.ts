import type { ColorRgb } from '$stylist/color/type/object/color-rgb';

/** Channels of `#rgb` or `#rrggbb`; any other text is an error, not black. */
export function transformHexToRgb(hex: string): ColorRgb {
	const digits = /^#([\da-f]{3}|[\da-f]{6})$/i.exec(hex.trim())?.[1];
	if (!digits) throw new TypeError(`Expected #rgb or #rrggbb, got "${hex}"`);
	const full = digits.length === 3 ? digits.replace(/./g, '$&$&') : digits;
	return {
		red: parseInt(full.slice(0, 2), 16),
		green: parseInt(full.slice(2, 4), 16),
		blue: parseInt(full.slice(4, 6), 16)
	};
}
