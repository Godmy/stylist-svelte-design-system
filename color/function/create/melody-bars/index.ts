import type { ColorMetre } from '$stylist/color/type/object/color-metre';
import type { ColorNote } from '$stylist/color/type/object/color-note';

/** Positions of the bar lines inside a melody, in beats from its start; empty without a metre. */
export function createMelodyBars(
	notes: readonly ColorNote[],
	metre?: ColorMetre
): readonly number[] {
	if (!metre) return [];
	const total = notes.reduce((sum, note) => sum + note.beats, 0);
	const length = (metre.count * 4) / metre.unit;
	const bars: number[] = [];
	for (let position = metre.upbeat || length; position < total - 0.01; position += length)
		bars.push(position);
	return bars;
}
