import type { ColorKey } from '$stylist/color/type/alias/color-key';
import type { ColorKeyAuthor } from '$stylist/color/type/alias/color-key-author';

/**
 * Colours that musicians associated with major keys: table 27 of "Prometheus". A missing key was
 * not recorded. Table 27 contradicts table 5 and frame 73 on Rimsky-Korsakov's flat keys; the two
 * agreeing sources are used for them.
 */
export const COLOR_KEY_ASSOCIATION: Readonly<
	Record<ColorKeyAuthor, Readonly<Partial<Record<ColorKey, string>>>>
> = {
	mozart: { c: '#ffcb06', 'b-flat': '#ee1c25', f: '#231f20' },
	scriabin: {
		c: '#ee1c25',
		g: '#f58221',
		d: '#ffcb06',
		a: '#71bf44',
		e: '#16c0f3',
		b: '#89c3c0',
		'f-sharp': '#0095da',
		'd-flat': '#8882bd',
		'a-flat': '#a64686',
		'e-flat': '#afb9c0',
		'b-flat': '#afb9c0',
		f: '#ec008d'
	},
	'rimsky-korsakov': {
		c: '#ffffff',
		g: '#d58b37',
		d: '#ffcb06',
		a: '#f6adcc',
		e: '#0095da',
		b: '#524fa1',
		'f-sharp': '#008a84',
		'd-flat': '#a25641',
		'a-flat': '#8882bd',
		'e-flat': '#6fbcbf',
		'b-flat': '#6fbcbf',
		f: '#71bf44'
	},
	loef: {
		c: '#ffffff',
		g: '#cbdb2b',
		d: '#ffcb06',
		a: '#f58221',
		e: '#ee2027',
		b: '#b41e8e',
		'f-sharp': '#231f20',
		'd-flat': '#8882bd',
		'a-flat': '#0071bb',
		'e-flat': '#2aaae1',
		'b-flat': '#009b97',
		f: '#71bf44'
	},
	yuryev: {
		c: '#ffcb06',
		g: '#8882bd',
		d: '#b3ba35',
		a: '#f173ac',
		e: '#219c89',
		b: '#f58221',
		'f-sharp': '#524fa1',
		'd-flat': '#d9cd07',
		'a-flat': '#b41e8e',
		'e-flat': '#71bf44',
		'b-flat': '#ee1c25',
		f: '#2aaae1'
	}
};
