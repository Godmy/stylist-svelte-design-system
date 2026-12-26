import type { MessageCatalog } from '$stylist/localization/type/object/message-catalog';

/** Messages of ColorLightPart. */
export const COLOR_LIGHT_PART_MESSAGE = {
	id: 'color/component/organism/color-light-part',
	role: { screen: 'aria-label', strip: 'aria-label', play: 'action', stop: 'action', bar: 'label' },
	text: {
		en: {
			screen: 'Light of the current bar',
			strip: 'Light by bars, {bars} in all',
			play: 'Play the light',
			stop: 'Stop',
			bar: 'Bar {bar} of {bars}'
		},
		ru: {
			screen: 'Свет текущего такта',
			strip: 'Свет по тактам, всего {bars}',
			play: 'Пустить свет',
			stop: 'Стоп',
			bar: 'Такт {bar} из {bars}'
		}
	}
} as const satisfies MessageCatalog;
