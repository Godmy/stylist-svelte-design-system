import type { MessageCatalog } from '$stylist/localization/type/object/message-catalog';

/** Messages of ColorStaff. */
export const COLOR_STAFF_MESSAGE = {
	id: 'color/component/molecule/color-staff',
	role: {
		label: 'aria-label',
		rest: 'value'
	},
	text: {
		en: {
			label: 'Color staff: {notes}',
			rest: 'rest'
		},
		ru: {
			label: 'Цветной нотный стан: {notes}',
			rest: 'пауза'
		}
	}
} as const satisfies MessageCatalog;
