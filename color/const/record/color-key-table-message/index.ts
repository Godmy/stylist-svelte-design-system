import type { MessageCatalog } from '$stylist/localization/type/object/message-catalog';

/** Messages of ColorKeyTable: headings, keys and authors. */
export const COLOR_KEY_TABLE_MESSAGE = {
	id: 'color/component/organism/color-key-table',
	role: {
		caption: 'title',
		key: 'label',
		missing: 'empty',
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
		f: 'value',
		mozart: 'value',
		scriabin: 'value',
		'rimsky-korsakov': 'value',
		loef: 'value',
		yuryev: 'value'
	},
	text: {
		en: {
			caption: 'Colors that musicians associated with keys',
			key: 'Key',
			missing: 'not recorded',
			c: 'C major',
			g: 'G major',
			d: 'D major',
			a: 'A major',
			e: 'E major',
			b: 'B major',
			'f-sharp': 'F-sharp major',
			'd-flat': 'D-flat major',
			'a-flat': 'A-flat major',
			'e-flat': 'E-flat major',
			'b-flat': 'B-flat major',
			f: 'F major',
			mozart: 'W. A. Mozart',
			scriabin: 'A. N. Scriabin',
			'rimsky-korsakov': 'N. A. Rimsky-Korsakov',
			loef: 'Carl Loef',
			yuryev: 'F. I. Yuryev'
		},
		ru: {
			caption: 'Музыкально-цветовые ассоциации тональностей',
			key: 'Тональность',
			missing: 'нет данных',
			c: 'До мажор',
			g: 'Соль мажор',
			d: 'Ре мажор',
			a: 'Ля мажор',
			e: 'Ми мажор',
			b: 'Си мажор',
			'f-sharp': 'Фа-диез мажор',
			'd-flat': 'Ре-бемоль мажор',
			'a-flat': 'Ля-бемоль мажор',
			'e-flat': 'Ми-бемоль мажор',
			'b-flat': 'Си-бемоль мажор',
			f: 'Фа мажор',
			mozart: 'В. А. Моцарт',
			scriabin: 'А. Н. Скрябин',
			'rimsky-korsakov': 'Н. А. Римский-Корсаков',
			loef: 'Карл Лоэф',
			yuryev: 'Ф. И. Юрьев'
		}
	}
} as const satisfies MessageCatalog;
