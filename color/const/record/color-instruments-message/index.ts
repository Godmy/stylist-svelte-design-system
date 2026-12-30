import type { MessageCatalog } from '$stylist/localization/type/object/message-catalog';

/** Messages of ColorInstruments. */
export const COLOR_INSTRUMENTS_MESSAGE = {
	id: 'color/component/molecule/color-instruments',
	role: {
		label: 'aria-label',
		voices: 'aria-label',
		all: 'action',
		voice: 'action',
		silent: 'value',
		suggested: 'action',
		hintAll: 'hint',
		hintVoice: 'hint',
		strings: 'value',
		brass: 'value',
		choir: 'value',
		organ: 'value',
		flute: 'value',
		piano: 'value',
		harp: 'value',
		bells: 'value',
		timpani: 'value',
		tone: 'value'
	},
	text: {
		en: {
			label: 'Musical instruments',
			voices: 'Whose instruments to choose',
			all: 'Whole piece',
			voice: 'Voice {number}: {instruments}',
			silent: 'silent',
			suggested: 'As the piece was written',
			hintAll: 'The chosen instrument plays all the voices.',
			hintVoice: 'Several instruments play the voice together; without any it is silent.',
			strings: 'strings',
			brass: 'brass',
			choir: 'choir',
			organ: 'organ',
			flute: 'flute',
			piano: 'piano',
			harp: 'harp',
			bells: 'bells',
			timpani: 'timpani',
			tone: 'plain tone'
		},
		ru: {
			label: 'Музыкальные инструменты',
			voices: 'Чьи инструменты выбирать',
			all: 'Вся пьеса',
			voice: 'Голос {number}: {instruments}',
			silent: 'молчит',
			suggested: 'Как задумано в пьесе',
			hintAll: 'Выбранный инструмент играет все голоса.',
			hintVoice: 'Несколько инструментов играют голос вместе, без инструментов он молчит.',
			strings: 'струнные',
			brass: 'медные духовые',
			choir: 'хор',
			organ: 'орган',
			flute: 'флейта',
			piano: 'фортепиано',
			harp: 'арфа',
			bells: 'колокола',
			timpani: 'литавры',
			tone: 'простой тон'
		}
	}
} as const satisfies MessageCatalog;
