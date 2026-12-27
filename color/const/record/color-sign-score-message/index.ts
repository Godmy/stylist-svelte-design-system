import type { MessageCatalog } from '$stylist/localization/type/object/message-catalog';

/** Messages of ColorSignScore. */
export const COLOR_SIGN_SCORE_MESSAGE = {
	id: 'color/component/molecule/color-sign-score',
	role: {
		label: 'aria-label',
		rest: 'value'
	},
	text: {
		en: {
			label: 'Melody in color signs: {notes}',
			rest: 'rest'
		},
		ru: {
			label: 'Мелодия знаками цветов: {notes}',
			rest: 'пауза'
		}
	}
} as const satisfies MessageCatalog;
