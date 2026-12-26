import type { MessageCatalog } from '$stylist/localization/type/object/message-catalog';

/** Messages of ColorComposer. */
export const COLOR_COMPOSER_MESSAGE = {
	id: 'color/component/organism/color-composer',
	role: {
		work: 'label',
		none: 'value',
		stack: 'label',
		screen: 'aria-label',
		text: 'label',
		hint: 'hint',
		compose: 'action',
		keyboard: 'title',
		beats: 'label',
		rest: 'action',
		undo: 'action',
		clear: 'action',
		notation: 'label',
		unknown: 'error',
		key: 'label',
		any: 'value',
		tempo: 'label',
		play: 'action',
		stop: 'action',
		empty: 'empty'
	},
	text: {
		en: {
			work: 'Example',
			none: 'choose a work',
			stack: 'Add to the last chord',
			screen: 'Color of the current sound',
			text: 'Verse',
			hint: 'Mark stress with a capital vowel inside a word: the stressed note is longer.',
			compose: 'Turn the verse into a melody',
			keyboard: 'Add notes',
			beats: 'Beats',
			rest: 'Rest',
			undo: 'Undo',
			clear: 'Clear',
			notation: 'Notes',
			unknown: 'Not understood: {words}',
			key: 'Key',
			any: 'any',
			tempo: 'Tempo, beats per minute',
			play: 'Play',
			stop: 'Stop',
			empty: 'Write a verse or press the keys.'
		},
		ru: {
			work: 'Пример',
			none: 'выберите произведение',
			stack: 'Добавлять к последнему аккорду',
			screen: 'Цвет текущего звука',
			text: 'Стихи',
			hint: 'Отметьте ударение заглавной гласной внутри слова: ударная нота длиннее.',
			compose: 'Превратить стихи в мелодию',
			keyboard: 'Добавить ноты',
			beats: 'Доли',
			rest: 'Пауза',
			undo: 'Отменить',
			clear: 'Очистить',
			notation: 'Ноты',
			unknown: 'Не удалось разобрать: {words}',
			key: 'Тональность',
			any: 'любая',
			tempo: 'Темп, долей в минуту',
			play: 'Играть',
			stop: 'Стоп',
			empty: 'Напишите стихи или нажимайте клавиши.'
		}
	}
} as const satisfies MessageCatalog;
