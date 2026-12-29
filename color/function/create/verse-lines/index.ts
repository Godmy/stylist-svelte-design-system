import { resolveColorContrast } from '$stylist/color/function/resolve/color-contrast';
import { resolveSyllableColor } from '$stylist/color/function/resolve/syllable-color';
import { transformTextToSyllables } from '$stylist/color/function/transform/text-to-syllables';
import type { ColorVerseSyllable } from '$stylist/color/type/object/color-verse-syllable';

/**
 * Rhythm of a verse: lines of words of coloured syllables. A stressed syllable lasts two beats, the
 * others one, `start` counts from the beginning of the line. Words without vowels are left out.
 */
export function createVerseLines(text: string, language?: 'de') {
	const lines: { beats: number; words: ColorVerseSyllable[][] }[] = [];
	let line = { beats: 0, words: [] as ColorVerseSyllable[][] };
	let word: ColorVerseSyllable[] | undefined;
	const close = () => {
		if (line.words.length) lines.push(line);
		line = { beats: 0, words: [] };
	};
	for (const syllable of transformTextToSyllables(text, language)) {
		const hex = resolveSyllableColor(syllable);
		if (!hex) {
			word = undefined;
			if (syllable.before.includes('\n')) close();
			continue;
		}
		if (!word) line.words.push((word = []));
		const beats = syllable.stressed ? 2 : 1;
		word.push({
			label: (syllable.before + syllable.vowel + syllable.after).toLowerCase(),
			start: line.beats,
			beats,
			stressed: syllable.stressed,
			hex,
			ink: resolveColorContrast(hex)
		});
		line.beats += beats;
	}
	close();
	return lines;
}
