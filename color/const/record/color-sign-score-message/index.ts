import type { MessageCatalog } from '$stylist/localization/type/object/message-catalog';

/** Messages of ColorSignScore. */
export const COLOR_SIGN_SCORE_MESSAGE = {
	id: 'color/component/molecule/color-sign-score',
	role: {
		label: 'aria-label'
	},
	text: {
		en: {
			label: 'Melody in color signs: {notes}'
		},
		ru: {
			label: 'Мелодия знаками цветов: {notes}'
		}
	}
} as const satisfies MessageCatalog;
