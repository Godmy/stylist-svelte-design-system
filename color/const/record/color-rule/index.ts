import type { ColorRuleEntry } from '$stylist/color/type/object/color-rule-entry';

/** Rules of Florian Yuryev's system that are enough to compose colour music. */
export const COLOR_RULE: Readonly<Record<string, ColorRuleEntry>> = {
	note: {
		title: { en: 'A note is a color', ru: 'Нота — это цвет' },
		text: {
			en: 'The twelve notes of an octave are the twelve steps of the color scale: C is scarlet, D yellow, E warm green, F green, G sky blue, A violet, B pink. Sharps take the colors between them.',
			ru: 'Двенадцать нот октавы — двенадцать ступеней цветоряда: до — алый, ре — жёлтый, ми — тёплый зелёный, фа — зелёный, соль — голубой, ля — фиолетовый, си — розовый. Диезам достаются цвета между ними.'
		},
		source: { en: 'frame 99', ru: 'кадр 99' }
	},
	octave: {
		title: { en: 'An octave is lightness', ru: 'Октава — это светлота' },
		text: {
			en: 'The same note keeps its color in every octave. Higher octaves whiten it, lower ones darken it.',
			ru: 'Одна и та же нота во всех октавах сохраняет свой цвет. Выше он белеет, ниже темнеет.'
		},
		source: { en: 'Prometheus, table 25', ru: '«Прометей», таблица 25' }
	},
	key: {
		title: { en: 'A key is a palette', ru: 'Тональность — это палитра' },
		text: {
			en: 'A key gives a melody seven colors that go together. The general color of the piece is the color of its second degree, the middle of the seven notes laid out by fifths: C major is yellow, like D.',
			ru: 'Тональность даёт мелодии семь сочетающихся цветов. Общий колорит — цвет второй ступени, середины этих семи нот по квинтам: до мажор жёлтый, как ре.'
		},
		source: {
			en: 'Prometheus, tables 22 and 27',
			ru: '«Прометей», таблицы 22 и 27'
		}
	},
	fifth: {
		title: { en: 'Neighbors are a fifth apart', ru: 'Соседи отстоят на квинту' },
		text: {
			en: 'Keys a fifth apart differ in one color only, so passing between them is smooth. The farther the keys, the sharper the change of color.',
			ru: 'Тональности на расстоянии квинты отличаются всего одним цветом, поэтому переход между ними мягкий. Чем дальше тональности, тем резче меняется цвет.'
		},
		source: { en: 'Prometheus, table 22; frame 79', ru: '«Прометей», таблица 22; кадр 79' }
	},
	chord: {
		title: { en: 'A chord is nested shapes', ru: 'Аккорд — это вложенные фигуры' },
		text: {
			en: 'In a major chord the bass is the outer shape and the top note is the center. The root and the fifth are squares, the third is a circle. A minor chord is drawn as circles that rise from the bass to the top note.',
			ru: 'В мажорном аккорде бас — внешняя фигура, верхняя нота — середина. Основной тон и квинта — квадраты, терция — круг. Минорный аккорд рисуют кругами, которые поднимаются от баса к верхней ноте.'
		},
		source: { en: 'frame 78', ru: 'кадр 78' }
	},
	vowel: {
		title: { en: 'A vowel is a color and a note', ru: 'Гласная — это цвет и нота' },
		text: {
			en: 'Every vowel has a color, and the color has a note, so a verse already contains a melody: О is scarlet and C, А is yellow and D, И is sky blue and G.',
			ru: 'У каждой гласной есть цвет, а у цвета нота, поэтому в стихах уже спрятана мелодия: о — алый и до, а — жёлтый и ре, и — голубой и соль.'
		},
		source: { en: 'frames 95, 96 and 99', ru: 'кадры 95, 96 и 99' }
	},
	syllable: {
		title: { en: 'A consonant takes the vowel’s color', ru: 'Согласная берёт цвет гласной' },
		text: {
			en: 'Consonants have no color of their own. They shape the syllable, and the whole syllable is painted with its vowel.',
			ru: 'Своего цвета у согласных нет. Они задают форму слога, а весь слог окрашен цветом его гласной.'
		},
		source: { en: 'frame 95', ru: 'кадр 95' }
	},
	stress: {
		title: { en: 'Stress is length', ru: 'Ударение — это длительность' },
		text: {
			en: 'A stressed syllable lasts twice as long. An unstressed Е shifts to emerald and an unstressed О to orange, as they sound weaker.',
			ru: 'Ударный слог длится вдвое дольше. Безударная е уходит в изумрудный, а безударная о — в оранжевый: звучат они слабее.'
		},
		source: {
			en: 'reconstructed from frames 97 and 99',
			ru: 'восстановлено по кадрам 97 и 99'
		}
	},
	rest: {
		title: { en: 'Silence is black', ru: 'Тишина — это чёрный' },
		text: {
			en: 'A rest is a black gap. In Yuryev’s table gray also stands for quiet sound and white for very loud.',
			ru: 'Пауза — чёрный промежуток. Ещё у Юрьева серый означает тихий звук, а белый — очень громкий.'
		},
		source: { en: 'frame 99', ru: 'кадр 99' }
	}
};
