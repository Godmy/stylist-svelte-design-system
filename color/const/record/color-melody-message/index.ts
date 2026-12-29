import type { MessageCatalog } from '$stylist/localization/type/object/message-catalog';

/** Messages of ColorMelody. */
export const COLOR_MELODY_MESSAGE = {
	id: 'color/component/molecule/color-melody',
	role: {
		label: 'aria-label',
		voice: 'aria-label',
		rest: 'value',
		metre: 'label',
		outside: 'hint',
		tremolo: 'value',
		fermata: 'value'
	},
	text: {
		en: {
			label: 'Color melody',
			voice: 'Voice {number}',
			rest: 'rest',
			metre: 'Metre',
			outside: 'outside the key',
			tremolo: 'tremolo',
			fermata: 'fermata'
		},
		ru: {
			label: 'Цветная мелодия',
			voice: 'Голос {number}',
			rest: 'пауза',
			metre: 'Размер',
			outside: 'вне тональности',
			tremolo: 'тремоло',
			fermata: 'фермата'
		}
	}
} as const satisfies MessageCatalog;
