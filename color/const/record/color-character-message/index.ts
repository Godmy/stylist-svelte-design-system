import type { MessageCatalog } from '$stylist/localization/type/object/message-catalog';

/** Messages of ColorCharacter. */
export const COLOR_CHARACTER_MESSAGE = {
	id: 'color/component/molecule/color-character',
	role: {
		label: 'aria-label',
		between: 'value',
		opposite: 'value'
	},
	text: {
		en: {
			label: 'Circle of the characters of color',
			between: 'not named',
			opposite: '{name} — opposite: {other}'
		},
		ru: {
			label: 'Круг характеров цвета',
			between: 'без названия',
			opposite: '{name} — напротив: {other}'
		}
	}
} as const satisfies MessageCatalog;
