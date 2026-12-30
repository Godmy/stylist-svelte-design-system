import type { MessageCatalog } from '$stylist/localization/type/object/message-catalog';

/** Messages of ColorPlaylist. */
export const COLOR_PLAYLIST_MESSAGE = {
	id: 'color/component/page/color-playlist',
	role: {
		label: 'aria-label',
		pieces: 'aria-label'
	},
	text: {
		en: {
			label: 'Color music to choose from',
			pieces: 'Pieces'
		},
		ru: {
			label: 'Цветомузыка на выбор',
			pieces: 'Композиции'
		}
	}
} as const satisfies MessageCatalog;
