import type { MessageCatalog } from '$stylist/localization/type/object/message-catalog';

/** Messages of ColorStaff. */
export const COLOR_STAFF_MESSAGE = {
	id: 'color/component/molecule/color-staff',
	role: {
		label: 'aria-label'
	},
	text: {
		en: {
			label: 'Color staff: {notes}'
		},
		ru: {
			label: 'Цветной нотный стан: {notes}'
		}
	}
} as const satisfies MessageCatalog;
