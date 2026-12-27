import { resolveToneNumber } from '$stylist/color/function/resolve/tone-number';
import type { ColorNote } from '$stylist/color/type/object/color-note';

/**
 * Places the notes of a melody side by side: every column starts at `start` beats and carries the
 * numbers of its tones. The range covers all the tones with a margin of `margin` semitones.
 */
export function createMelodyColumns(notes: readonly ColorNote[], margin = 1) {
	let start = 0;
	const columns = notes.map((note) => {
		const column = {
			note,
			start,
			tones: note.tone ? [note.tone, ...(note.chord ?? [])].map(resolveToneNumber) : []
		};
		// Very short notes still need room for the sign.
		start += Math.max(note.beats, 0.75);
		return column;
	});
	const numbers = columns.flatMap((column) => column.tones);
	const low = numbers.length ? Math.min(...numbers) : 48;
	const high = numbers.length ? Math.max(...numbers) : 59;
	return { columns, beats: start, low: low - margin, high: high + margin };
}
