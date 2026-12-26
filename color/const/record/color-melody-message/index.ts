import type { MessageCatalog } from '$stylist/localization/type/object/message-catalog';

/** Messages of ColorMelody. */
export const COLOR_MELODY_MESSAGE = {
	id: 'color/component/molecule/color-melody',
	role: { label: 'aria-label', rest: 'value', outside: 'hint' },
	text: {
		en: { label: 'Color melody', rest: 'rest', outside: 'outside the key' },
		ru: { label: 'Цветная мелодия', rest: 'пауза', outside: 'вне тональности' }
	}
} as const satisfies MessageCatalog;
