import type { MessageCatalog } from '$stylist/localization/type/object/message-catalog';

/** Messages of ColorPalette. */
export const COLOR_PALETTE_MESSAGE = {
	id: 'color/component/molecule/color-palette',
	role: {
		sixteen: 'aria-label',
		console: 'aria-label',
		pair: 'value',
		color: 'value',
		gray: 'value'
	},
	text: {
		en: {
			sixteen: 'Sixteen steps and their pairs',
			console: "Gidoni's console: 24 colors and brightness from black to white",
			pair: 'step {step} and step {other}',
			color: 'color {step}',
			gray: 'brightness {step}'
		},
		ru: {
			sixteen: 'Шестнадцать ступеней и их пары',
			console: 'Пульт Гидони: 24 цвета и яркость от чёрного до белого',
			pair: 'ступень {step} и ступень {other}',
			color: 'цвет {step}',
			gray: 'яркость {step}'
		}
	}
} as const satisfies MessageCatalog;
