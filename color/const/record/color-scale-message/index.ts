import type { MessageCatalog } from '$stylist/localization/type/object/message-catalog';

/** Names of the colour scale steps, shared by the components of the domain. */
export const COLOR_SCALE_MESSAGE = {
	id: 'color/const/record/color-scale-message',
	role: {
		scarlet: 'value',
		orange: 'value',
		yellow: 'value',
		'yellow-green': 'value',
		'warm-green': 'value',
		green: 'value',
		emerald: 'value',
		sky: 'value',
		blue: 'value',
		violet: 'value',
		purple: 'value',
		pink: 'value',
		black: 'value',
		gray: 'value',
		white: 'value'
	},
	text: {
		en: {
			scarlet: 'scarlet',
			orange: 'orange',
			yellow: 'yellow',
			'yellow-green': 'yellow-green',
			'warm-green': 'warm green',
			green: 'green',
			emerald: 'emerald',
			sky: 'sky blue',
			blue: 'blue',
			violet: 'violet',
			purple: 'purple',
			pink: 'pink',
			black: 'black',
			gray: 'gray',
			white: 'white'
		},
		ru: {
			scarlet: 'алый',
			orange: 'оранжевый',
			yellow: 'жёлтый',
			'yellow-green': 'жёлто-зелёный',
			'warm-green': 'тёплый зелёный',
			green: 'зелёный',
			emerald: 'изумрудный',
			sky: 'голубой',
			blue: 'синий',
			violet: 'фиолетовый',
			purple: 'пурпурный',
			pink: 'розовый',
			black: 'чёрный',
			gray: 'серый',
			white: 'белый'
		}
	}
} as const satisfies MessageCatalog;
