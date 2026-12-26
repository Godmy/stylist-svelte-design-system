/**
 * Angle of refraction in radians by Snell's law, or `undefined` when the light is totally
 * reflected. Angles are measured from the normal of the surface.
 */
export function resolveRefraction(angle: number, from: number, to: number): number | undefined {
	const sine = (Math.sin(angle) * from) / to;
	return Math.abs(sine) > 1 ? undefined : Math.asin(sine);
}
