import type { MessageCatalog } from '$stylist/localization/type/object/message-catalog';

/** Messages of EyeSensitivity. */
export const COLOR_EYE_SENSITIVITY_MESSAGE = {
	id: 'color/component/molecule/eye-sensitivity',
	role: { label: 'aria-label', photopic: 'label', scotopic: 'label', unit: 'label' },
	text: {
		en: {
			label:
				'Sensitivity of the eye by wavelength: by day it peaks at 555 nm, in twilight at 507 nm',
			photopic: 'Day, cones: peak at 555 nm',
			scotopic: 'Twilight, rods: peak at 507 nm',
			unit: 'Wavelength, nm'
		},
		ru: {
			label: 'Чувствительность глаза по длинам волн: днём максимум на 555 нм, в сумерках на 507 нм',
			photopic: 'День, колбочки: максимум 555 нм',
			scotopic: 'Сумерки, палочки: максимум 507 нм',
			unit: 'Длина волны, нм'
		}
	}
} as const satisfies MessageCatalog;
