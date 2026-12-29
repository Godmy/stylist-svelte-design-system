import type { ColorMetre } from '$stylist/color/type/object/color-metre';

/** Whether a bar line falls on the position, in beats from the start of the melody. */
export function checkMelodyBar(position: number, { count, unit, upbeat = 0 }: ColorMetre): boolean {
	const length = (count * 4) / unit;
	const offset = position - upbeat;
	// Triplets are written with rounded durations.
	const tolerance = 0.01;
	if (position < tolerance || offset < -tolerance) return false;
	const rest = ((offset % length) + length) % length;
	return Math.min(rest, length - rest) < tolerance;
}
