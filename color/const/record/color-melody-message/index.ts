import type { MessageCatalog } from '$stylist/localization/type/object/message-catalog';

/** Messages of ColorMelody. */
export const COLOR_MELODY_MESSAGE = {
	id: 'color/component/molecule/color-melody',
	role: { label: 'aria-label', rest: 'value', metre: 'label', outside: 'hint' },
	text: {
		en: { label: 'Color melody', rest: 'rest', metre: 'Metre', outside: 'outside the key' },
		ru: { label: 'Цветная мелодия', rest: 'пауза', metre: 'Размер', outside: 'вне тональности' }
	}
} as const satisfies MessageCatalog;
