import type { MessageCatalog } from '$stylist/localization/type/object/message-catalog';

/** Messages of ColorTopic. */
export const COLOR_TOPIC_MESSAGE = {
	id: 'color/component/organism/color-topic',
	role: { note: 'label', source: 'label' },
	text: {
		en: { note: 'Keep in mind', source: 'Source' },
		ru: { note: 'Важно', source: 'Источник' }
	}
} as const satisfies MessageCatalog;
