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
			en: 'The same note keeps its color in every octave. Higher octaves whiten it, lower ones darken it. Another way is to shift the hue a little along the spectrum.',
			ru: 'Одна и та же нота во всех октавах сохраняет свой цвет. Выше он белеет, ниже темнеет. Есть и второй способ: немного сдвигать оттенок по спектру.'
		},
		source: { en: 'Prometheus, tables 24 and 25', ru: '«Прометей», таблицы 24 и 25' }
	},
	key: {
		title: { en: 'A key is a palette', ru: 'Тональность — это палитра' },
		text: {
			en: 'A key gives a melody seven colors that go together. The general color of the piece is the color of its second degree, the middle of the seven notes laid out by fifths: C major is yellow, like D. A minor key has the color of its relative major.',
			ru: 'Тональность даёт мелодии семь сочетающихся цветов. Общий колорит — цвет второй ступени, середины этих семи нот по квинтам: до мажор жёлтый, как ре. У минора цвет параллельного мажора.'
		},
		source: {
			en: 'Prometheus, tables 22, 26 and 27',
			ru: '«Прометей», таблицы 22, 26 и 27'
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
			en: 'The bass is the outer shape, the top note is the center. The shape tells the sign of the note: a circle is a natural, a diamond is a sharp, a square is a flat. Major chords stand on white, minor ones on black.',
			ru: 'Бас — внешняя фигура, верхняя нота — середина. Фигура показывает знак ноты: круг — без знака, ромб — диез, квадрат — бемоль. Мажорный аккорд стоит на белом, минорный — на чёрном.'
		},
		source: {
			en: 'frames 78 and 79; Prometheus, table 26',
			ru: 'кадры 78 и 79; «Прометей», таблица 26'
		}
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
		title: { en: 'Stress is length and light', ru: 'Ударение — это длительность и свет' },
		text: {
			en: 'A stressed syllable lasts twice as long and is lighter than the others. An unstressed Е shifts to emerald; the other vowels keep their hue but darken.',
			ru: 'Ударный слог длится вдвое дольше и светлее остальных. Безударная е уходит в изумрудный, остальные гласные цвет сохраняют, но темнеют.'
		},
		source: {
			en: 'reconstructed from frames 97, 98 and 102',
			ru: 'восстановлено по кадрам 97, 98 и 102'
		}
	},
	width: {
		title: { en: 'Width is time', ru: 'Ширина — это время' },
		text: {
			en: 'The longer a note, the wider its color. A note twice as long is exactly twice as wide, so the rhythm can be seen without hearing it.',
			ru: 'Чем дольше нота, тем шире её цвет. Нота вдвое длиннее ровно вдвое шире, поэтому ритм виден глазами.'
		},
		source: {
			en: 'reconstructed from frames 80 and 97',
			ru: 'восстановлено по кадрам 80 и 97'
		}
	},
	metre: {
		title: { en: 'A bar is an equal share of time', ru: 'Такт — это равная доля времени' },
		text: {
			en: 'Lines cut a melody into bars of one length; only the first one may be shorter. In the notes the metre comes first and the lines divide the bars: 4/4 C4:2 E4:2 | G4:4. A beat is a quarter note. Notes in parentheses are joined by a slur and may share a syllable: (D4[ga] E4).',
			ru: 'Черты делят мелодию на такты одной длины, короче может быть только первый. В нотах сначала пишут размер, а черты разделяют такты: 4/4 C4:2 E4:2 | G4:4. Доля — это четвертная нота. Ноты в скобках связаны лигой и могут делить один слог: (D4[га] E4).'
		},
		source: {
			en: 'reconstructed from frames 103 and 104; Prometheus, table 28',
			ru: 'восстановлено по кадрам 103 и 104; «Прометей», таблица 28'
		}
	},
	voices: {
		title: {
			en: 'Every voice lives its own time',
			ru: 'Голоса живут своей длительностью'
		},
		text: {
			en: 'Several melodies may sound together, each in its own row: while the lower color lasts, the upper ones change. In the notes voices are divided by //, from the top down: 4/4 E5:2 D5:2 // C4:4.',
			ru: 'Несколько мелодий могут звучать вместе, каждая своим рядом: пока нижний цвет длится, верхние меняются. В нотах голоса разделяют знаком // сверху вниз: 4/4 E5:2 D5:2 // C4:4.'
		},
		source: {
			en: 'reconstructed from frame 80; Prometheus, table 28a',
			ru: 'восстановлено по кадру 80; «Прометей», таблица 28а'
		}
	},
	tremolo: {
		title: { en: 'A tremolo is striped', ru: 'Тремоло — это полосы' },
		text: {
			en: 'Two notes that quickly take turns are striped with each other’s color. In the notes it is an asterisk after the beats: Bb4+Db5:2*. The light does not flash, that would be dangerous.',
			ru: 'Две ноты, которые быстро чередуются, исчерчены цветом друг друга. В нотах это звёздочка после долей: Bb4+Db5:2*. Свет при этом не мигает: это было бы опасно.'
		},
		source: { en: 'frame 80', ru: 'кадр 80' }
	},
	fermata: {
		title: { en: 'A fermata stops time', ru: 'Фермата останавливает время' },
		text: {
			en: 'A note under a fermata lasts longer than written, and all the voices wait for it. The width of the color stays the same. In the notes it is a caret: C4:4^. We hold it half as long again; the source does not say how long.',
			ru: 'Нота под ферматой длится дольше, чем записано, и её ждут все голоса. Ширина цвета не меняется. В нотах это крышечка: C4:4^. Мы держим её в полтора раза дольше: точного времени источник не даёт.'
		},
		source: { en: 'frame 80', ru: 'кадр 80' }
	},
	rest: {
		title: { en: 'Silence is black', ru: 'Тишина — это чёрный' },
		text: {
			en: 'A rest is a black gap.',
			ru: 'Пауза — чёрный промежуток.'
		},
		source: { en: 'frame 99', ru: 'кадр 99' }
	},
	loudness: {
		title: { en: 'Loudness is gray and white', ru: 'Громкость — это серый и белый' },
		text: {
			en: 'A quiet sound (p) leans toward gray, a very loud one (ff) toward white. In the notes it is written after a tilde: C4~p, C4~ff. How strongly to lean is our choice.',
			ru: 'Тихий звук (p) уходит в серый, очень громкий (ff) — в белый. В нотах это пишут после тильды: C4~p, C4~ff. Насколько сильно менять цвет, решили мы.'
		},
		source: { en: 'frame 99', ru: 'кадр 99' }
	},
	timbre: {
		title: { en: 'Light has a timbre', ru: 'У света есть тембр' },
		text: {
			en: 'Light may shine evenly, swell and fade like a wind instrument, flash like a percussion one or vibrate like a bowed string.',
			ru: 'Свет может гореть ровно, плавно нарастать и гаснуть, как звук духовых, резко вспыхивать, как удар, или вибрировать, как струна под смычком.'
		},
		source: { en: 'Prometheus, texts 1 and 2', ru: '«Прометей», тексты 1 и 2' }
	}
};
