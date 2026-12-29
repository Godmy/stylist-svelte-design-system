import type { ColorWork } from '$stylist/color/type/object/color-work';

/** Works that Yuryev coloured in the filmstrip; all of them are in the public domain. */
export const COLOR_WORK: Readonly<Record<string, ColorWork>> = {
	kimigayo: {
		title: { en: 'Kimigayo, the opening', ru: '«Кимигайо», начало' },
		author: { en: 'the anthem of Japan', ru: 'гимн Японии' },
		source: { en: 'frame 103', ru: 'кадр 103' },
		tempo: 70,
		notation:
			'4/4 D4[ki] C4[mi] (D4[ga] E4) | (G4[yo] E4) D4[wa]:2 | E4[chi] G4[yo] (A4[ni] G4:0.5 A4:0.5) | D5[ya] B4[chi] A4[yo] G4[ni]'
	},
	'ave-maria': {
		title: { en: 'Ave Maria, the opening', ru: '«Аве Мария», начало' },
		author: { en: 'Franz Schubert', ru: 'Франц Шуберт' },
		source: { en: 'Prometheus, table 28b', ru: '«Прометей», таблица 28б' },
		note: {
			en: 'Written in C major, as in the table. The metre is worked out from the bar line.',
			ru: 'Записано в до мажоре, как в таблице. Размер выведен из тактовой черты.'
		},
		tempo: 50,
		key: 'c',
		notation: '4/4 C5[А]:1.5 B4[вэ]:0.25 C5[Ма]:0.25 E5[ри]:1.75 D5[и]:0.25 | C5[я]'
	},
	blessing: {
		title: { en: 'I Bless You, Forests, the opening', ru: '«Благословляю вас, леса», начало' },
		author: {
			en: 'Pyotr Tchaikovsky, words by Aleksey Tolstoy',
			ru: 'П. И. Чайковский, слова А. К. Толстого'
		},
		source: {
			en: 'frame 92; Prometheus, table 28b',
			ru: 'кадр 92; «Прометей», таблица 28б'
		},
		tempo: 60,
		key: 'd',
		notation:
			'4/4 F#3[Бла]:0.5 G3[го]:0.5 A3[слов]:0.5 A3[ля]:0.5 C#3[ю]:0.5 D3[вас]:0.5 E3[ле]:0.5 | F#3[са]:1.5'
	},
	basho: {
		title: { en: 'Haiku about the autumn wind', ru: 'Хайку об осеннем ветре' },
		author: { en: 'Matsuo Bashō', ru: 'Мацуо Басё' },
		source: { en: 'frame 104', ru: 'кадр 104' },
		note: {
			en: 'Japanese written in Cyrillic. The last syllable is spelled дзэ, as it sounds and as it is colored in the frame. The note of ё stands on B-flat but has the color of B; the staff is followed.',
			ru: 'Японский текст кириллицей. Последний слог записан как «дзэ»: так он звучит и так раскрашен в кадре. Нота слога «ё» стоит на си-бемоле, но окрашена как си; мы верим стану.'
		},
		tempo: 160,
		key: 'c',
		mode: 'minor',
		text: 'Иси яма-но\nиси ёри сироси\nаки-но кадзэ',
		notation:
			'4/4 G5+Eb5+C5:4 | G5[и]:2 G5[си]:2 | Eb5[я]:2 D5[ма]:2 | C5[но]:4 | G4[и]:2 G4[си]:2 | Bb4[ё]:4 | G4[ри]:2 G4[си]:2 | C5[ро]:4 | G4[си]:4 | D5[а]:2 G4[ки]:2 | C5[но]:4 | D5[ка]:2 E5+C5+G4[дзэ]:2 | E5+C5+G4:4'
	},
	mayakovsky: {
		title: {
			en: 'An Extraordinary Adventure, an excerpt',
			ru: '«Необычайное приключение», отрывок'
		},
		author: { en: 'Vladimir Mayakovsky', ru: 'Владимир Маяковский' },
		source: { en: 'frame 98', ru: 'кадр 98' },
		tempo: 140,
		text: 'ПойдЁм, поЭт,\nвзорИм,\nвспоЁм,\nу мИра в сЕром хлАме.\nЯ бУду сОлнце лить своЁ,\nа ты — своЁ,\nстихАми!'
	},
	'blok-azure': {
		title: { en: 'Approaches, Meetings, Burnings', ru: '«Приближений, сближений, сгораний»' },
		author: { en: 'Alexander Blok', ru: 'Александр Блок' },
		source: { en: 'frame 97', ru: 'кадр 97' },
		tempo: 100,
		text: 'ПриближЕний, сближЕний, сгорАний\nне приЕмлет лазУрная тишь…'
	},
	'blok-twelve': {
		title: { en: 'The Twelve, an excerpt', ru: '«Двенадцать», отрывок' },
		author: { en: 'Alexander Blok', ru: 'Александр Блок' },
		source: { en: 'frame 97', ru: 'кадр 97' },
		tempo: 140,
		text: 'РеволюцьОнный держИте шаг!\nНеугомОнный не дрЕмлет враг!'
	},
	'blok-path': {
		title: { en: 'The Road Is Open', ru: '«Открытый путь за далью вольной»' },
		author: { en: 'Alexander Blok', ru: 'Александр Блок' },
		source: { en: 'frame 102', ru: 'кадр 102' },
		tempo: 100,
		text: 'ОткрЫтый пУть за дАлью вОльной,\nно берегИтесь, вдАль стремЯсь,\nчтоб гОлос мЕди колокОльной\nне опрокИнулся на вАс.'
	},
	'heine-pine': {
		title: { en: 'A Pine Tree Stands Alone', ru: '«Ein Fichtenbaum steht einsam»' },
		author: { en: 'Heinrich Heine', ru: 'Генрих Гейне' },
		source: { en: 'frame 101', ru: 'кадр 101' },
		note: {
			en: 'In German, by its own reading: ei sounds like а, ö like ё, ü like ю.',
			ru: 'По-немецки, с немецким чтением: ei звучит как «а», ö — как «ё», ü — как «ю».'
		},
		tempo: 100,
		language: 'de',
		text: 'Ein Fichtenbaum steht einsam\nim Norden auf kahler Höh.\nIhn schläfert; mit weißer Decke\numhüllen ihn Eis und Schnee.'
	}
};
