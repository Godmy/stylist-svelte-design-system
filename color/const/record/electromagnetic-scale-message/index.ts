import type { MessageCatalog } from '$stylist/localization/type/object/message-catalog';

/** Messages of ElectromagneticScale. */
export const COLOR_ELECTROMAGNETIC_SCALE_MESSAGE = {
	id: 'color/component/molecule/electromagnetic-scale',
	role: {
		label: 'aria-label',
		unit: 'label',
		gamma: 'value',
		'x-ray': 'value',
		ultraviolet: 'value',
		visible: 'value',
		infrared: 'value',
		microwave: 'value',
		radio: 'value'
	},
	text: {
		en: {
			label: 'Scale of electromagnetic waves',
			unit: 'Wavelength, nm',
			gamma: 'Gamma rays',
			'x-ray': 'X-rays',
			ultraviolet: 'Ultraviolet',
			visible: 'Visible light',
			infrared: 'Infrared',
			microwave: 'Microwaves',
			radio: 'Radio waves'
		},
		ru: {
			label: 'Шкала электромагнитных волн',
			unit: 'Длина волны, нм',
			gamma: 'Гамма-лучи',
			'x-ray': 'Рентгеновские',
			ultraviolet: 'Ультрафиолет',
			visible: 'Видимый свет',
			infrared: 'Инфракрасные',
			microwave: 'Микроволны',
			radio: 'Радиоволны'
		}
	}
} as const satisfies MessageCatalog;
