import type { ColorNote } from '$stylist/color/type/object/color-note';

/**
 * Width of a beat that leaves `room` for the shortest note, so that no note has to be widened and
 * widths stay proportional to time. It is never less than `base` or more than four times that.
 */
export function resolveMelodyUnit(notes: readonly ColorNote[], base: number, room: number): number {
	const shortest = Math.min(1, ...notes.map((note) => note.beats));
	return Math.min(Math.max(base, room / shortest), base * 4);
}
