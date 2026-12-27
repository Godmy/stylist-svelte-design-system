import { TOKEN_COLOR_VOWEL_SWATCH } from '$stylist/color/const/array/color-vowel-swatch';
import { COLOR_SCALE } from '$stylist/color/const/record/color-scale';
import { COLOR_VOWEL_ASSOCIATION } from '$stylist/color/const/record/color-vowel-association';
import { COLOR_BROWN } from '$stylist/color/const/value/color-brown';
import type { ColorVowelAuthor } from '$stylist/color/type/alias/color-vowel-author';

/** Colour that an author gave to a letter, the first one if there are two. */
export function resolveLetterColor(letter: string, author: ColorVowelAuthor): string | undefined {
	const small = letter.toLowerCase();
	const swatch = TOKEN_COLOR_VOWEL_SWATCH.find((key) =>
		COLOR_VOWEL_ASSOCIATION[author][key]?.split(' ').includes(small)
	);
	return swatch && (swatch === 'brown' ? COLOR_BROWN : COLOR_SCALE[swatch].hex);
}
