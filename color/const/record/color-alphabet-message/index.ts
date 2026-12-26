import type { MessageCatalog } from '$stylist/localization/type/object/message-catalog';

/** Messages of ColorAlphabet. */
export const COLOR_ALPHABET_MESSAGE = {
	id: 'color/component/molecule/color-alphabet',
	role: { plain: 'label', iotated: 'label', weak: 'label' },
	text: {
		en: { plain: 'Plain vowels', iotated: 'Iotated vowels', weak: 'Unstressed о and е' },
		ru: { plain: 'Простые гласные', iotated: 'Йотированные', weak: 'Безударные о и е' }
	}
} as const satisfies MessageCatalog;
