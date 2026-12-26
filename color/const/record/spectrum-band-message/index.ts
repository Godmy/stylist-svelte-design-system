import type { MessageCatalog } from '$stylist/localization/type/object/message-catalog';

/** Messages of SpectrumBand. */
export const COLOR_SPECTRUM_BAND_MESSAGE = {
	id: 'color/component/molecule/spectrum-band',
	role: { label: 'aria-label', unit: 'label' },
	text: {
		en: { label: 'Visible spectrum from {min} to {max} nm', unit: 'Wavelength, nm' },
		ru: { label: 'Видимый спектр от {min} до {max} нм', unit: 'Длина волны, нм' }
	}
} as const satisfies MessageCatalog;
