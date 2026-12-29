import { createMelodyBars } from '$stylist/color/function/create/melody-bars';
import { resolveToneNumber } from '$stylist/color/function/resolve/tone-number';
import type { ColorMetre } from '$stylist/color/type/object/color-metre';
import type { ColorNote } from '$stylist/color/type/object/color-note';

/**
 * Places the notes of a melody side by side: every column starts at `start` beats and carries the
 * numbers of its tones, `slurs` are pairs of the first and the last column under one slur. The
 * range covers all the tones with a margin of `margin` semitones.
 */
export function createMelodyColumns(notes: readonly ColorNote[], margin = 1, metre?: ColorMetre) {
	let start = 0;
	const columns = notes.map((note) => {
		const column = {
			note,
			start,
			tones: note.tone ? [note.tone, ...(note.chord ?? [])].map(resolveToneNumber) : []
		};
		start += note.beats;
		return column;
	});
	const slurs = notes.flatMap((note, from) => {
		if (!note.slurred || notes[from - 1]?.slurred) return [];
		const end = notes.findIndex((item, index) => index > from && !item.slurred);
		const to = end < 0 ? notes.length - 1 : end;
		return to > from ? [{ from, to }] : [];
	});
	const numbers = columns.flatMap((column) => column.tones);
	const low = numbers.length ? Math.min(...numbers) : 48;
	const high = numbers.length ? Math.max(...numbers) : 59;
	return {
		columns,
		beats: start,
		bars: createMelodyBars(notes, metre),
		slurs,
		low: low - margin,
		high: high + margin
	};
}
