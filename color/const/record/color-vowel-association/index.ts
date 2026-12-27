import type { ColorVowelAuthor } from '$stylist/color/type/alias/color-vowel-author';
import type { ColorVowelSwatch } from '$stylist/color/type/alias/color-vowel-swatch';

/**
 * Letters that authors associated with colours (frame 96), separated by spaces. In the survey some
 * letters got two colours. The black letter of Khlebnikov is hard to read in the frame and is given
 * after his own alphabet: п.
 */
export const COLOR_VOWEL_ASSOCIATION: Readonly<
	Record<ColorVowelAuthor, Readonly<Partial<Record<ColorVowelSwatch, string>>>>
> = {
	yuryev: {
		yellow: 'а',
		'yellow-green': 'я',
		'warm-green': 'э',
		green: 'е',
		emerald: 'еи',
		sky: 'и',
		blue: 'ы',
		violet: 'ю',
		purple: 'у',
		pink: 'ё',
		scarlet: 'о',
		orange: 'оа'
	},
	rimbaud: { green: 'u', blue: 'o', scarlet: 'i', white: 'e', black: 'a' },
	khlebnikov: {
		yellow: 'г',
		green: 'в',
		sky: 'к',
		blue: 'м',
		pink: 'н',
		scarlet: 'о',
		white: 'л',
		black: 'п',
		gray: 'с'
	},
	bely: {
		'yellow-green': 'е',
		blue: 'и',
		violet: 'ю',
		purple: 'у',
		scarlet: 'о',
		brown: 'ж',
		white: 'а'
	},
	survey: {
		yellow: 'е о',
		'yellow-green': 'я',
		'warm-green': 'э',
		green: 'и',
		emerald: 'ю',
		sky: 'и',
		blue: 'ы',
		violet: 'ю у',
		pink: 'ё',
		scarlet: 'о а',
		orange: 'ё'
	},
	zhuravlev: {
		yellow: 'о',
		'yellow-green': 'э',
		emerald: 'у',
		blue: 'и',
		pink: 'а',
		brown: 'ы'
	}
};
