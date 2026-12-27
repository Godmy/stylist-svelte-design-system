import { COLOR_VOWEL_STEP } from '$stylist/color/const/record/color-vowel-step';
import { COLOR_VOWEL_STEP_GERMAN } from '$stylist/color/const/record/color-vowel-step-german';
import type { ColorSyllable } from '$stylist/color/type/object/color-syllable';

/**
 * Splits a text into syllables and gives every vowel its step. Joined, the pieces are the text.
 *
 * Stress is marked with an acute accent (`а́`) or a capital vowel inside a word (`пУть`); `ё` and
 * the vowel of a one-syllable word of three letters or more are stressed as well. Where stress is
 * known, an unstressed `е` becomes emerald (frames 97 and 98). A sonorant
 * before another consonant closes its syllable: `ла-зур-ная`.
 *
 * German is read as in frame 101: `ei` sounds like а, `e` and `ä` are green, `ö` is ё, `ü` is ю.
 */
export function transformTextToSyllables(text: string, language?: 'de'): readonly ColorSyllable[] {
	const steps =
		language === 'de' ? { ...COLOR_VOWEL_STEP, ...COLOR_VOWEL_STEP_GERMAN } : COLOR_VOWEL_STEP;
	const pattern =
		language === 'de'
			? /e[iy]|ai|ie|[aeiouäöüy]\u0301?/giu
			: /(?:[jy](?=[aeou]))?[aeiou]\u0301?|[аеёиоуыэюя]\u0301?/giu;
	const plain = (value: string): ColorSyllable => ({
		before: value,
		vowel: '',
		after: '',
		stressed: false,
		weak: false
	});
	return (text.normalize('NFC').match(/[\p{L}\u0301]+|[^\p{L}\u0301]+/gu) ?? []).flatMap((word) => {
		const vowels = [...word.matchAll(pattern)];
		if (!vowels.length) return [plain(word)];
		const letters = word.replaceAll('\u0301', '');
		const shouted = letters.length > 1 && letters === letters.toUpperCase();
		const marked = vowels.map(({ 0: vowel, index }) => {
			const last = vowel.replace('\u0301', '').slice(-1);
			const capital = !shouted && index > 0 && last !== last.toLowerCase();
			return vowel.includes('\u0301') || /ё/i.test(vowel) || capital;
		});
		if (vowels.length === 1 && letters.length >= 3) marked[0] = true;
		const known = vowels.length === 1 || marked.includes(true);
		let start = 0;
		return vowels.map((match, index) => {
			const vowel = match[0];
			const open = match.index + vowel.length;
			const next = vowels[index + 1];
			const between = word.slice(open, next?.index);
			const close = next
				? (/^[йрлмнrlmn]ь?(?=[^ьъ])/iu.exec(between)?.[0].length ?? 0)
				: between.length;
			const before = word.slice(start, match.index);
			start = open + close;
			const letter = vowel.replace('\u0301', '').toLowerCase();
			const weak = known && !marked[index];
			return {
				before,
				vowel,
				after: word.slice(open, start),
				step: weak && letter === 'е' ? 'emerald' : steps[letter],
				stressed: marked[index],
				weak
			};
		});
	});
}
