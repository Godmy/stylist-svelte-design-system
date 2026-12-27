import { resolveSyllableColor } from '$stylist/color/function/resolve/syllable-color';
import { transformTextToSyllables } from '$stylist/color/function/transform/text-to-syllables';
import type { ColorPaintedLine } from '$stylist/color/type/object/color-painted-line';

/**
 * Lays the vowel colours of a poem under its translation line by line, so that the colour keeps
 * the sound of the original (frame 98). Extra lines of either text are kept.
 */
export function transformTranslationToLines(
	original: string,
	translation: string
): readonly ColorPaintedLine[] {
	const first = original.split('\n');
	const second = translation.split('\n');
	return Array.from({ length: Math.max(first.length, second.length) }, (_, index) => ({
		original: first[index] ?? '',
		text: second[index] ?? '',
		blocks: transformTextToSyllables(first[index] ?? '').flatMap((syllable) => {
			const hex = resolveSyllableColor(syllable);
			return hex ? [{ hex, beats: syllable.stressed ? 1.5 : 1, stressed: syllable.stressed }] : [];
		})
	}));
}
