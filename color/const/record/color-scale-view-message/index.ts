import type { MessageCatalog } from '$stylist/localization/type/object/message-catalog';

/** Messages of ColorScale. */
export const COLOR_SCALE_VIEW_MESSAGE = {
	id: 'color/component/molecule/color-scale',
	role: { label: 'aria-label', wavelength: 'value' },
	text: {
		en: { label: 'Color scale', wavelength: '{value} nm' },
		ru: { label: 'Цветоряд', wavelength: '{value} нм' }
	}
} as const satisfies MessageCatalog;
