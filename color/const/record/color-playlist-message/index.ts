import type { MessageCatalog } from '$stylist/localization/type/object/message-catalog';

/** Messages of ColorPlaylist. */
export const COLOR_PLAYLIST_MESSAGE = {
	id: 'color/component/page/color-playlist',
	role: {
		label: 'aria-label',
		catalogs: 'aria-label',
		pieces: 'aria-label',
		winter: 'action',
		birthday: 'action',
		discovery: 'action'
	},
	text: {
		en: {
			label: 'Color music to choose from',
			catalogs: 'Catalogs',
			pieces: 'Pieces',
			winter: 'New Year',
			birthday: 'Birthday',
			discovery: 'For discoverers'
		},
		ru: {
			label: 'Цветомузыка на выбор',
			catalogs: 'Каталоги',
			pieces: 'Композиции',
			winter: 'Новый год',
			birthday: 'День рождения',
			discovery: 'Первооткрывателям'
		}
	}
} as const satisfies MessageCatalog;
