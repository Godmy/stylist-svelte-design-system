import type { MessageCatalog } from '$stylist/localization/type/object/message-catalog';

/** Messages of ColorVowelTable: headings, authors and brown. */
export const COLOR_VOWEL_TABLE_MESSAGE = {
	id: 'color/component/organism/color-vowel-table',
	role: {
		caption: 'title',
		author: 'label',
		brown: 'value',
		yuryev: 'value',
		rimbaud: 'value',
		khlebnikov: 'value',
		bely: 'value',
		survey: 'value',
		zhuravlev: 'value'
	},
	text: {
		en: {
			caption: 'Colors of letters by different authors',
			author: 'Author',
			brown: 'brown',
			yuryev: 'F. I. Yuryev',
			rimbaud: 'Arthur Rimbaud',
			khlebnikov: 'Velimir Khlebnikov',
			bely: 'Andrei Bely',
			survey: 'Survey of a group',
			zhuravlev: 'A. P. Zhuravlev'
		},
		ru: {
			caption: 'Цвета букв у разных авторов',
			author: 'Автор',
			brown: 'коричневый',
			yuryev: 'Ф. И. Юрьев',
			rimbaud: 'Артюр Рембо',
			khlebnikov: 'Велимир Хлебников',
			bely: 'Андрей Белый',
			survey: 'Опрос коллектива',
			zhuravlev: 'А. П. Журавлёв'
		}
	}
} as const satisfies MessageCatalog;
