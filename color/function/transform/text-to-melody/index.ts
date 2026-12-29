import { transformTextToSyllables } from '$stylist/color/function/transform/text-to-syllables';
import type { ColorNote } from '$stylist/color/type/object/color-note';

/**
 * Melody hidden in a text: every vowel is a note, a stressed syllable lasts two beats, a comma or
 * a dash rests for one beat, the end of a phrase or a line for two. The rests are our addition to
 * the pictures of the source, `rests` turns them off.
 */
export function transformTextToMelody(
	text: string,
	octave = 4,
	language?: 'de',
	rests = true
): readonly ColorNote[] {
	const notes: ColorNote[] = [];
	for (const { before, vowel, after, step, stressed } of transformTextToSyllables(text, language)) {
		if (step) {
			notes.push({
				tone: { step, octave },
				beats: stressed ? 2 : 1,
				lyric: before + vowel + after
			});
			continue;
		}
		if (!rests) continue;
		const beats = /[.!?…\n]/.test(before) ? 2 : /[,;:—–]/.test(before) ? 1 : 0;
		// Neither a leading rest nor two rests in a row.
		if (beats && notes.at(-1)?.tone) notes.push({ beats });
	}
	return notes.at(-1)?.tone ? notes : notes.slice(0, -1);
}
