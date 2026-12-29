import type { MessageCatalog } from '$stylist/localization/type/object/message-catalog';

/** Messages of ColorVerse. */
export const COLOR_VERSE_MESSAGE = {
	id: 'color/component/molecule/color-verse',
	role: { label: 'aria-label', beats: 'value' },
	text: {
		en: { label: 'Rhythm of the verse: {lines}', beats: 'beats: {count}' },
		ru: { label: 'Ритм стиха: {lines}', beats: 'долей: {count}' }
	}
} as const satisfies MessageCatalog;
