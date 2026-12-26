import type { ColorKey } from '$stylist/color/type/alias/color-key';
import type { ColorScaleStep } from '$stylist/color/type/alias/color-scale-step';

/** First step of every key; flats sound as the neighbouring sharps. */
export const COLOR_KEY_TONIC: Readonly<Record<ColorKey, ColorScaleStep>> = {
	c: 'scarlet',
	g: 'sky',
	d: 'yellow',
	a: 'violet',
	e: 'warm-green',
	b: 'pink',
	'f-sharp': 'emerald',
	'd-flat': 'orange',
	'a-flat': 'blue',
	'e-flat': 'yellow-green',
	'b-flat': 'purple',
	f: 'green'
};
