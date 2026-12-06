import type { MessageCatalog } from '$stylist/localization/type/object/message-catalog';

/** Messages of CountryFlag: the accessible name of the flag and of an unknown code. */
export const LOCALIZATION_COUNTRY_FLAG_MESSAGE = {
	id: 'localization/component/atom/country-flag',
	role: {
		flag: 'aria-label',
		unknown: 'aria-label'
	},
	text: {
		en: { flag: 'Flag of {country}', unknown: 'Unknown country' },
		ru: { flag: 'Флаг: {country}', unknown: 'Неизвестная страна' },
		ar: { flag: 'علم {country}', unknown: 'بلد غير معروف' },
		he: { flag: 'דגל {country}', unknown: 'מדינה לא ידועה' }
	}
} as const satisfies MessageCatalog;
