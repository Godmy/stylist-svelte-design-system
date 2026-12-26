import { resolveGlassIndex } from '$stylist/color/function/resolve/glass-index';
import { resolveRefraction } from '$stylist/color/function/resolve/refraction';
import type { ColorPoint } from '$stylist/color/type/object/color-point';

/**
 * Path of one colour through an equilateral prism with its apex at (200, 40) and a side of 160:
 * entry in the middle of the left face, exit from the right face, end on a screen at `screen`.
 * Light falls at 55° to the normal. `undefined` when the glass reflects the ray back inside.
 */
export function createPrismRay(
	wavelength: number,
	spread: number,
	screen: number
): { entry: ColorPoint; exit: ColorPoint; end: ColorPoint } | undefined {
	const index = resolveGlassIndex(wavelength, spread);
	const degree = Math.PI / 180;
	const inside = resolveRefraction(55 * degree, 1, index);
	if (inside === undefined) return undefined;
	// Screen angles grow clockwise; the inward normal of the left face points 30° down.
	const direction = 30 * degree - inside;
	const outside = resolveRefraction(60 * degree - inside, index, 1);
	if (outside === undefined) return undefined;
	const height = 160 * Math.sin(60 * degree);
	const entry = { x: 160, y: 40 + height / 2 };
	// Right face: x = 200 + t / 2, y = 40 + t * sin 60°.
	const slope = Math.tan(direction);
	const rise = Math.sin(60 * degree);
	const along = (entry.y + slope * (200 - entry.x) - 40) / (rise - slope / 2);
	const exit = { x: 200 + along / 2, y: 40 + along * rise };
	const leaving = outside - 30 * degree;
	return {
		entry,
		exit,
		end: { x: screen, y: exit.y + Math.tan(leaving) * (screen - exit.x) }
	};
}
