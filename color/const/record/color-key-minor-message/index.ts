import type { MessageCatalog } from '$stylist/localization/type/object/message-catalog';

/** Names of the minor keys by the key that begins with the same note. */
export const COLOR_KEY_MINOR_MESSAGE = {
	id: 'color/const/record/color-key-minor-message',
	role: {
		c: 'value',
		g: 'value',
		d: 'value',
		a: 'value',
		e: 'value',
		b: 'value',
		'f-sharp': 'value',
		'd-flat': 'value',
		'a-flat': 'value',
		'e-flat': 'value',
		'b-flat': 'value',
		f: 'value'
	},
	text: {
		en: {
			c: 'C minor',
			g: 'G minor',
			d: 'D minor',
			a: 'A minor',
			e: 'E minor',
			b: 'B minor',
			'f-sharp': 'F-sharp minor',
			'd-flat': 'C-sharp minor',
			'a-flat': 'G-sharp minor',
			'e-flat': 'E-flat minor',
			'b-flat': 'B-flat minor',
			f: 'F minor'
		},
		ru: {
			c: 'До минор',
			g: 'Соль минор',
			d: 'Ре минор',
			a: 'Ля минор',
			e: 'Ми минор',
			b: 'Си минор',
			'f-sharp': 'Фа-диез минор',
			'd-flat': 'До-диез минор',
			'a-flat': 'Соль-диез минор',
			'e-flat': 'Ми-бемоль минор',
			'b-flat': 'Си-бемоль минор',
			f: 'Фа минор'
		}
	}
} as const satisfies MessageCatalog;
