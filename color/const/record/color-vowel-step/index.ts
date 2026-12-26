import type { ColorScaleStep } from '$stylist/color/type/alias/color-scale-step';

/** Step of every vowel letter (frames 95, 96 and 99), Cyrillic and Latin. */
export const COLOR_VOWEL_STEP: Readonly<Record<string, ColorScaleStep>> = {
	о: 'scarlet',
	а: 'yellow',
	я: 'yellow-green',
	э: 'warm-green',
	е: 'green',
	и: 'sky',
	ы: 'blue',
	ю: 'violet',
	у: 'purple',
	ё: 'pink',
	o: 'scarlet',
	a: 'yellow',
	ja: 'yellow-green',
	ya: 'yellow-green',
	e: 'warm-green',
	je: 'green',
	ye: 'green',
	i: 'sky',
	ju: 'violet',
	yu: 'violet',
	u: 'purple',
	jo: 'pink',
	yo: 'pink'
};
