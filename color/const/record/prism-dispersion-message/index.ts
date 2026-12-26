import type { MessageCatalog } from '$stylist/localization/type/object/message-catalog';

/** Messages of PrismDispersion. */
export const COLOR_PRISM_DISPERSION_MESSAGE = {
	id: 'color/component/molecule/prism-dispersion',
	role: { label: 'aria-label', white: 'label', red: 'label', violet: 'label' },
	text: {
		en: {
			label: 'A prism splits white light into a spectrum from red to violet',
			white: 'white light',
			red: 'red',
			violet: 'violet'
		},
		ru: {
			label: 'Призма разлагает белый свет в спектр от красного до фиолетового',
			white: 'белый свет',
			red: 'красный',
			violet: 'фиолетовый'
		}
	}
} as const satisfies MessageCatalog;
