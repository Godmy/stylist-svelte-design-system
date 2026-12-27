import type { MessageCatalog } from '$stylist/localization/type/object/message-catalog';

/** Messages of ColorNoteTable: headings and authors of the note colours. */
export const COLOR_NOTE_TABLE_MESSAGE = {
	id: 'color/component/organism/color-note-table',
	role: {
		caption: 'title',
		author: 'label',
		missing: 'empty',
		yuryev: 'value',
		chinese: 'value',
		newton: 'value',
		castel: 'value',
		helmholtz: 'value',
		loef: 'value',
		scriabin: 'value'
	},
	text: {
		en: {
			caption: 'Colors of notes by different authors',
			author: 'Author',
			missing: 'not colored',
			yuryev: 'F. I. Yuryev, 1961',
			chinese: 'Ancient China, 3rd century BC',
			newton: 'Isaac Newton',
			castel: 'Louis Bertrand Castel',
			helmholtz: 'Hermann von Helmholtz',
			loef: 'Carl Loef',
			scriabin: 'A. N. Scriabin, supposed'
		},
		ru: {
			caption: 'Цвета нот у разных авторов',
			author: 'Автор',
			missing: 'без цвета',
			yuryev: 'Ф. И. Юрьев, 1961',
			chinese: 'Древний Китай, III век до н. э.',
			newton: 'Исаак Ньютон',
			castel: 'Луи Бертран Кастель',
			helmholtz: 'Герман Гельмгольц',
			loef: 'Карл Лоэф',
			scriabin: 'А. Н. Скрябин, предположительно'
		}
	}
} as const satisfies MessageCatalog;
