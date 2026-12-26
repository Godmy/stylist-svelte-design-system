import type { MessageCatalog } from '$stylist/localization/type/object/message-catalog';

/** Messages of ColorKeyboard. */
export const COLOR_KEYBOARD_MESSAGE = {
	id: 'color/component/molecule/color-keyboard',
	role: { label: 'aria-label' },
	text: {
		en: { label: 'Color keyboard' },
		ru: { label: 'Цветная клавиатура' }
	}
} as const satisfies MessageCatalog;
