import { createScoreSlices } from '$stylist/color/function/create/score-slices';
import { resolveToneNumber } from '$stylist/color/function/resolve/tone-number';
import type { ColorNote } from '$stylist/color/type/object/color-note';
import type { ColorScoreSound } from '$stylist/color/type/object/color-score-sound';

/** Sounds of voices that go together. A tone repeated under a slur is held, not struck again. */
export function createScoreSounds(
	voices: readonly (readonly ColorNote[])[]
): readonly ColorScoreSound[] {
	const slices = createScoreSlices(voices);
	const tonesOf = (note?: ColorNote) => (note?.tone ? [note.tone, ...(note.chord ?? [])] : []);
	const crowds = slices.map((slice) =>
		slice.notes.reduce((sum, note, voice) => sum + tonesOf(voices[voice][note]).length, 0)
	);
	return voices.flatMap((notes, voice) => {
		const tied = (index: number, number: number) =>
			!!notes[index]?.slurred &&
			!notes[index].tremolo &&
			!notes[index + 1]?.tremolo &&
			[notes[index], notes[index + 1]].every((note) =>
				tonesOf(note).some((tone) => resolveToneNumber(tone) === number)
			);
		return notes.flatMap((note, index) => {
			const tones = tonesOf(note);
			const lowest = Math.min(...tones.map(resolveToneNumber));
			return tones.flatMap((tone): ColorScoreSound[] => {
				const number = resolveToneNumber(tone);
				if (tied(index - 1, number)) return [];
				let last = index;
				while (tied(last, number)) last += 1;
				const from = slices.findIndex((slice) => slice.notes[voice] === index);
				const to = slices.findLastIndex((slice) => slice.notes[voice] === last);
				if (from < 0 || to < from) return [];
				return [
					{
						tone,
						voice,
						slice: from,
						length: slices[to].time + slices[to].length - slices[from].time,
						crowd: Math.max(...crowds.slice(from, to + 1)),
						...(note.loudness && { loudness: note.loudness }),
						joined: !!notes[index - 1]?.slurred,
						joins: !!notes[last].slurred && !!notes[last + 1]?.tone,
						...(note.tremolo && { turn: number === lowest ? 0 : 1 })
					}
				];
			});
		});
	});
}
