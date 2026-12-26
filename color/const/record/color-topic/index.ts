import type { ColorTopicKey } from '$stylist/color/type/alias/color-topic';
import type { ColorTopicEntry } from '$stylist/color/type/object/color-topic-entry';

/** Descriptions of the figures for the reader. */
export const COLOR_TOPIC: Readonly<Record<ColorTopicKey, ColorTopicEntry>> = {
	'prism-dispersion': {
		title: { en: 'A prism splits white light', ru: 'Призма разлагает белый свет' },
		text: {
			en: 'Glass bends short waves more than long ones, so a white beam leaves the prism as a fan of colors: red is bent least, violet most. Newton sent a single color through a second prism and saw that it no longer changed.',
			ru: 'Стекло преломляет короткие волны сильнее длинных, поэтому белый луч выходит из призмы веером цветов: красный отклоняется меньше всех, фиолетовый больше всех. Ньютон пропустил один цвет через вторую призму и увидел, что он больше не меняется.'
		},
		note: {
			en: 'The angles are calculated for ordinary optical glass, but the spread of colors is exaggerated: the real fan is several times narrower.',
			ru: 'Углы рассчитаны для обычного оптического стекла, но расхождение цветов преувеличено: настоящий веер в несколько раз уже.'
		},
		source: { en: 'filmstrip, frames 10–11', ru: 'диафильм, кадры 10–11' }
	},
	'electromagnetic-scale': {
		title: { en: 'Light among other waves', ru: 'Свет среди других волн' },
		text: {
			en: 'Gamma rays, light and radio are the same kind of waves with different lengths. Every division of the scale is ten times longer than the previous one, and the eye sees only the narrow colored strip.',
			ru: 'Гамма-лучи, свет и радио — волны одной природы, но разной длины. Каждое деление шкалы в десять раз больше предыдущего, а глаз видит только узкую цветную полоску.'
		},
		note: {
			en: 'The borders between the ranges are a convention: neighboring ranges overlap, and different handbooks draw them differently.',
			ru: 'Границы между диапазонами условны: соседние перекрываются, и справочники проводят их по-разному.'
		},
		source: { en: 'filmstrip, frame 18', ru: 'диафильм, кадр 18' }
	},
	'spectrum-band': {
		title: { en: 'Color and wavelength', ru: 'Цвет и длина волны' },
		text: {
			en: 'Each place in the spectrum has its own wavelength, from about 400 nanometers for violet to 780 for the darkest red. The colors pass into each other smoothly; people divide them into named areas.',
			ru: 'Каждому месту спектра соответствует своя длина волны: примерно от 400 нанометров у фиолетового до 780 у самого тёмного красного. Цвета переходят друг в друга плавно, а на участки с названиями их делит человек.'
		},
		note: {
			en: 'A screen mixes three colors and cannot show pure spectral ones, so the band is an approximation.',
			ru: 'Экран смешивает три цвета и не может показать чистые спектральные, поэтому полоса передаёт их приблизительно.'
		},
		source: { en: 'filmstrip, frame 15', ru: 'диафильм, кадр 15' }
	},
	'eye-diagram': {
		title: { en: 'How the eye is built', ru: 'Как устроен глаз' },
		text: {
			en: 'The cornea and the lens gather light into a small inverted image on the retina. Its cells turn light into signals, and the optic nerve carries them to the brain. The sharpest color vision is in the fovea, where cones are packed most densely.',
			ru: 'Роговица и хрусталик собирают свет в маленькое перевёрнутое изображение на сетчатке. Её клетки превращают свет в сигналы, а зрительный нерв несёт их в мозг. Острее всего цвет виден в центральной ямке: там колбочки стоят плотнее всего.'
		},
		note: {
			en: 'The filmstrip counts the choroid as a part of the retina. They are different layers: the choroid supplies the retina with blood but does not sense light. The drawing is simplified and not to scale.',
			ru: 'В диафильме сосудистая оболочка причислена к сетчатке. Это разные слои: сосудистая оболочка снабжает сетчатку кровью, но свет не воспринимает. Рисунок упрощён, масштаб не соблюдён.'
		},
		source: { en: 'filmstrip, frame 31', ru: 'диафильм, кадр 31' }
	},
	'eye-sensitivity': {
		title: { en: 'Day and twilight vision', ru: 'Дневное и сумеречное зрение' },
		text: {
			en: 'By day we see with cones, which respond best to yellow-green light. In twilight rods take over, and their peak is shifted to blue-green. That is why a red flower darkens at dusk earlier than a blue one.',
			ru: 'Днём мы видим колбочками, и лучше всего они отзываются на жёлто-зелёный свет. В сумерках работают палочки, их максимум сдвинут к сине-зелёному. Поэтому вечером красный цветок темнеет раньше голубого.'
		},
		note: {
			en: 'Rods do not tell colors apart: they only respond to blue-green light more strongly. Both curves are scaled to the same height, though rods are far more sensitive.',
			ru: 'Палочки не различают цвета, они лишь сильнее отзываются на сине-зелёный свет. Обе кривые приведены к одной высоте, хотя палочки намного чувствительнее.'
		},
		source: {
			en: 'filmstrip, frames 33–34; CIE curves of 1924 and 1951',
			ru: 'диафильм, кадры 33–34; кривые МКО 1924 и 1951 годов'
		}
	},
	'color-vision-model': {
		title: { en: 'How we tell colors apart', ru: 'Как мы различаем цвета' },
		text: {
			en: 'Thomas Young supposed in 1802 that the eye has three kinds of receivers. Ewald Hering noticed that colors work in pairs: we never see a reddish green. Both were right about different stages: three types of cones receive light, and then their signals are compared in opposite pairs.',
			ru: 'Томас Юнг в 1802 году предположил, что в глазу три вида приёмников. Эвальд Геринг заметил, что цвета работают парами: красновато-зелёного мы не видим. Оба правы, но говорят о разных ступенях: свет принимают три типа колбочек, а затем их сигналы сравниваются в противоположных парах.'
		},
		note: {
			en: 'The colors of the cones are symbolic: each type responds to a wide part of the spectrum. The pairs measured in the nerve cells also do not match Hering’s pure colors exactly.',
			ru: 'Цвета колбочек условны: каждый тип отзывается на широкую часть спектра. И пары, измеренные в нервных клетках, не вполне совпадают с чистыми цветами Геринга.'
		},
		source: { en: 'filmstrip, frames 35, 37 and 39', ru: 'диафильм, кадры 35, 37 и 39' }
	},
	'color-mix-additive': {
		title: { en: 'Mixing light', ru: 'Смешение света' },
		text: {
			en: 'Light added to light becomes brighter: red and green give yellow, and all three beams give white. Screens work this way. James Clerk Maxwell used the same idea in 1861 to show a color photograph made of three shots.',
			ru: 'Свет, добавленный к свету, становится ярче: красный с зелёным дают жёлтый, а три луча вместе — белый. Так работают экраны. На том же принципе Джеймс Клерк Максвелл в 1861 году показал цветную фотографию, составленную из трёх снимков.'
		},
		note: {
			en: 'The filmstrip dates the photograph to 1855. In that year Maxwell only described the idea.',
			ru: 'В диафильме фотография датирована 1855 годом. Тогда Максвелл только описал идею.'
		},
		source: { en: 'filmstrip, frames 36 and 43', ru: 'диафильм, кадры 36 и 43' }
	},
	'color-mix-subtractive': {
		title: { en: 'Mixing paint', ru: 'Смешение красок' },
		text: {
			en: 'Paint takes a part of light away. Each new layer leaves less of it, so the mixture darkens: yellow over blue gives green, and three layers together give almost black. Color printing works this way.',
			ru: 'Краска отнимает часть света. С каждым слоем его остаётся меньше, и смесь темнеет: жёлтый поверх голубого даёт зелёный, а три слоя вместе — почти чёрный. Так устроена цветная печать.'
		},
		note: {
			en: 'The figure shows ideal transparent layers. Real paints turn gray and muddy in mixtures, so printers add a separate black ink.',
			ru: 'На схеме идеальные прозрачные слои. Настоящие краски в смеси сереют, поэтому в печати добавляют отдельную чёрную.'
		},
		source: { en: 'filmstrip, frames 40 and 43', ru: 'диафильм, кадры 40 и 43' }
	},
	'color-circle': {
		title: { en: 'Complementary colors', ru: 'Дополнительные цвета' },
		text: {
			en: 'In the circle every color stands opposite the one that cancels it: mixed optically, the two give gray. Side by side, on the contrary, they make each other look brighter.',
			ru: 'В круге напротив каждого цвета стоит тот, который его гасит: при оптическом смешении пара даёт серый. А рядом, наоборот, такие цвета усиливают друг друга.'
		},
		note: {
			en: 'The pairs follow Yuryev’s scale. In other color systems, for example on a screen, the opposite color may be slightly different.',
			ru: 'Пары взяты из цветоряда Юрьева. В других системах, например на экране, противоположный цвет может немного отличаться.'
		},
		source: { en: 'filmstrip, frames 44 and 79', ru: 'диафильм, кадры 44 и 79' }
	},
	'color-scale': {
		title: { en: 'Yuryev’s color scale', ru: 'Цветоряд Юрьева' },
		text: {
			en: 'The artist Florian Yuryev arranged twelve colors like the twelve keys of an octave and gave each one a hatch, a sign, a note and a vowel. With this system a melody or a poem can be written down in color.',
			ru: 'Художник Флориан Юрьев расположил двенадцать цветов как двенадцать клавиш октавы и дал каждому штриховку, знак, ноту и гласную. Такой системой можно записать цветом мелодию или стихотворение.'
		},
		note: {
			en: 'The links between color, note and vowel are the author’s artistic system, not a law of nature. A minus before the wavelength marks purple: the spectrum does not contain it, and the number belongs to its complementary color.',
			ru: 'Связь цвета с нотой и гласной — художественная система автора, а не закон природы. Минус перед длиной волны отмечает пурпурный: в спектре его нет, и число относится к его дополнительному цвету.'
		},
		source: {
			en: 'filmstrip, frame 99; Prometheus, figure 2',
			ru: 'диафильм, кадр 99; «Прометей», рисунок 2'
		}
	},
	'color-hatch': {
		title: { en: 'Color without color', ru: 'Цвет без цвета' },
		text: {
			en: 'When color is unavailable, a pattern can replace it: every color of the scale has its own hatching. It helps in black-and-white print and helps people who do not distinguish some colors. Heraldry has marked colors with hatching since the 17th century.',
			ru: 'Когда цвета нет, его может заменить рисунок: у каждого цвета ряда своя штриховка. Она выручает в чёрно-белой печати и помогает тем, кто не различает часть цветов. В геральдике цвета обозначают штриховкой с XVII века.'
		},
		note: {
			en: 'Yuryev’s hatching differs from the heraldic one, so the reader needs a key.',
			ru: 'Штриховка Юрьева не совпадает с геральдической, поэтому читателю нужна расшифровка.'
		},
		source: {
			en: 'filmstrip, frame 99; Prometheus, figure 3',
			ru: 'диафильм, кадр 99; «Прометей», рисунок 3'
		}
	},
	'color-key-table': {
		title: { en: 'The colors of musical keys', ru: 'Цвета тональностей' },
		text: {
			en: 'Some musicians associated keys with colors. For Scriabin C major was red, for Rimsky-Korsakov white. In Prometheus Scriabin even wrote a separate part for light.',
			ru: 'Некоторые музыканты связывали тональности с цветами. До мажор для Скрябина был красным, для Римского-Корсакова белым. В «Прометее» Скрябин даже написал отдельную партию света.'
		},
		note: {
			en: 'Such associations are personal, and the table shows how much they differ. The source tables disagree about Rimsky-Korsakov’s flat keys; the version confirmed by two of them is used.',
			ru: 'Такие ассоциации у каждого свои, и по таблице видно, как сильно они расходятся. О бемольных тональностях Римского-Корсакова таблицы источника спорят между собой; взят вариант, который подтверждают две из них.'
		},
		source: {
			en: 'filmstrip, frames 73–75; Prometheus, tables 5 and 27',
			ru: 'диафильм, кадры 73–75; «Прометей», таблицы 5 и 27'
		}
	}
};
