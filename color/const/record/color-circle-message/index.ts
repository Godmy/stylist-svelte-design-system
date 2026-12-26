import type { MessageCatalog } from '$stylist/localization/type/object/message-catalog';

/** Messages of ColorCircle. */
export const COLOR_CIRCLE_MESSAGE = {
	id: 'color/component/molecule/color-circle',
	role: { label: 'aria-label', pair: 'status' },
	text: {
		en: { label: 'Color circle', pair: 'Complementary colors: {color} and {complement}' },
		ru: { label: 'Цветовой круг', pair: 'Дополнительные цвета: {color} и {complement}' }
	}
} as const satisfies MessageCatalog;
