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
	},
	'color-key-circle': {
		title: { en: 'Twenty-four keys by fifths', ru: 'Двадцать четыре тональности по квинтам' },
		text: {
			en: 'Neighboring keys differ in one note, so their colors pass into each other softly. Major chords are outside on white, minor ones inside on black; a pair in one sector shares seven notes and a general color. A circle marks a natural, a diamond a sharp, a square a flat.',
			ru: 'Соседние тональности отличаются одной нотой, поэтому их цвета переходят друг в друга мягко. Мажорные аккорды снаружи на белом, минорные внутри на чёрном; у пары в одном секторе общие семь нот и общий колорит. Круг — нота без знака, ромб — диез, квадрат — бемоль.'
		},
		note: {
			en: 'The colors belong to Yuryev’s system: with another scale of notes the circle would look different.',
			ru: 'Цвета взяты из системы Юрьева: с другим цветорядом круг выглядел бы иначе.'
		},
		source: {
			en: 'filmstrip, frame 79; Prometheus, table 26',
			ru: 'диафильм, кадр 79; «Прометей», таблица 26'
		}
	},
	'color-impression': {
		title: { en: 'What color seems to be', ru: 'Чем кажется цвет' },
		text: {
			en: 'Red and orange seem warm and near, blue and green cold and far; dark violet seems heavy, yellow light. The parts of the figure have one temperature and one distance to the eye: the difference is only in perception.',
			ru: 'Красный и оранжевый кажутся тёплыми и близкими, синий и зелёный — холодными и далёкими; тёмный фиолетовый кажется тяжёлым, жёлтый — лёгким. У всех частей рисунка одна температура и одно расстояние до глаза: разница только в восприятии.'
		},
		note: {
			en: 'Lightness and surroundings matter as much as hue: a dark yellow is heavy, a pale violet is light.',
			ru: 'Светлота и окружение важны не меньше оттенка: тёмный жёлтый тяжёл, бледный фиолетовый лёгок.'
		},
		source: { en: 'filmstrip, frames 52–53', ru: 'диафильм, кадры 52–53' }
	},
	'color-character': {
		title: { en: 'Characters of color', ru: 'Характеры цвета' },
		text: {
			en: 'Yuryev puts eight colors in a circle so that opposite places have opposite characters: warm against cold, light against heavy, active against passive, solemn against simple. Goethe linked colors with feelings: orange with gladness, blue with sadness, green with calmness.',
			ru: 'Юрьев расставил восемь цветов по кругу так, что напротив стоят противоположные характеры: тёплый и холодный, лёгкий и тяжёлый, активный и пассивный, торжественный и простой. Гёте связал цвета с чувствами: оранжевый с радостью, синий с грустью, зелёный со спокойствием.'
		},
		note: {
			en: 'These are associations of authors, not laws: they depend on culture, experience and context.',
			ru: 'Это ассоциации авторов, а не законы: они зависят от культуры, опыта и обстановки.'
		},
		source: { en: 'filmstrip, frames 54 and 61', ru: 'диафильм, кадры 54 и 61' }
	},
	'color-mix-law': {
		title: { en: 'Three laws of optical mixing', ru: 'Три закона оптического смешения' },
		text: {
			en: 'Every color has a partner with which it fades to gray. Any two other colors give a color between them. And the result depends only on how the colors look, not on what light they are made of.',
			ru: 'У каждого цвета есть пара, с которой он гаснет до серого. Любые два других цвета дают промежуточный. А результат зависит только от того, как цвета выглядят, а не от того, из какого света они составлены.'
		},
		note: {
			en: 'The sums are calculated for light from a screen, so they differ from the printed ones, and some pairs leave a slight tint. Paints mix by another rule.',
			ru: 'Суммы рассчитаны для света экрана, поэтому отличаются от напечатанных, а у некоторых пар остаётся лёгкий оттенок. Краски смешиваются по другому правилу.'
		},
		source: { en: 'filmstrip, frames 44–46', ru: 'диафильм, кадры 44–46' }
	},
	'color-disc': {
		title: { en: 'Maxwell’s disc', ru: 'Вертушка Максвелла' },
		text: {
			en: 'Sectors of a fast disc follow each other so quickly that the eye adds them up into one color. The size of a sector is its share in the mixture.',
			ru: 'Секторы быстрого диска сменяются так скоро, что глаз складывает их в один цвет. Размер сектора — это его доля в смеси.'
		},
		note: {
			en: 'The figure does not really spin: flicker on a screen is unpleasant and may be dangerous. The mixture is calculated.',
			ru: 'Диск на экране не вращается по-настоящему: мерцание неприятно и бывает опасно. Смесь рассчитана.'
		},
		source: {
			en: 'filmstrip, frame 41; Prometheus, figure 4',
			ru: 'диафильм, кадр 41; «Прометей», рисунок 4'
		}
	},
	'chromaticity-diagram': {
		title: { en: 'Color graph', ru: 'Цветовой график' },
		text: {
			en: 'The curve holds pure spectral colors, numbers are wavelengths in nanometers, white is inside. A mixture of two lights lies on the straight line between them; if the line passes through white, the colors are complementary.',
			ru: 'На кривой лежат чистые спектральные цвета, числа — длины волн в нанометрах, белый внутри. Смесь двух лучей лежит на прямой между ними; если прямая проходит через белый, цвета дополнительные.'
		},
		note: {
			en: 'Only the dashed triangle can be shown on an ordinary screen. The lines of Yuryev’s pairs pass near white, not always through it.',
			ru: 'Обычный экран показывает только цвета внутри пунктирного треугольника. Прямые пар Юрьева проходят рядом с белым, но не всегда через него.'
		},
		source: { en: 'filmstrip, frame 41; CIE 1931', ru: 'диафильм, кадр 41; CIE 1931' }
	},
	'color-solid': {
		title: { en: 'Color solid', ru: 'Цветовое тело' },
		text: {
			en: 'Hue is not enough to name a color: it also has lightness and saturation. Going up the color gets lighter, away from the gray axis it gets purer. Every hue has its own shape, because the purest yellow is light and the purest blue is dark.',
			ru: 'Чтобы назвать цвет, мало оттенка: у него есть ещё светлота и насыщенность. Вверх цвет светлеет, от серой оси становится чище. У каждого оттенка своя форма, потому что самый чистый жёлтый светлый, а самый чистый синий тёмный.'
		},
		note: {
			en: 'The idea is that of Munsell’s atlas, but the cells are calculated in OKLCH and are not Munsell’s samples.',
			ru: 'Устройство такое же, как у атласа Манселла, но клетки рассчитаны в OKLCH и не повторяют его образцы.'
		},
		source: { en: 'filmstrip, frame 42', ru: 'диафильм, кадр 42' }
	},
	'color-row': {
		title: {
			en: 'Sixteen steps and twenty-four colors',
			ru: 'Шестнадцать ступеней и двадцать четыре цвета'
		},
		text: {
			en: 'A scale does not have to have twelve steps. In the scale of sixteen the pair of every step is eight places away. Gidoni’s console for light and color has twenty-four colors and a separate row of brightness.',
			ru: 'В цветоряду не обязательно двенадцать ступеней. В ряду из шестнадцати пара каждой ступени стоит через восемь мест. На пульте свето-цветового аппарата Гидони двадцать четыре цвета и отдельный ряд яркости.'
		},
		note: {
			en: 'The source prints the pairs without a caption; we read them as opposite colors.',
			ru: 'В источнике пары напечатаны без подписи; мы понимаем их как противоположные цвета.'
		},
		source: { en: 'Prometheus, tables 3 and 9b', ru: '«Прометей», таблицы 3 и 9б' }
	},
	'color-note-table': {
		title: { en: 'One note, many colors', ru: 'Одна нота — разные цвета' },
		text: {
			en: 'People have matched notes and colors for more than two thousand years, and the results disagree: C is white in China, crimson for Newton, red for Scriabin. That is why a color melody needs its scale to be named.',
			ru: 'Ноты с цветами сопоставляют больше двух тысяч лет, и ответы расходятся: до в Китае белое, у Ньютона малиновое, у Скрябина красное. Поэтому у цветной мелодии надо называть цветоряд.'
		},
		note: {
			en: 'The colors are measured on the filmstrip and may differ from the works of the authors: other sources give Castel a blue C, and the five Chinese degrees other colors.',
			ru: 'Цвета сняты с кадров и могут расходиться с трудами самих авторов: по другим источникам, до у Кастеля синее, а у пяти китайских ступеней иные цвета.'
		},
		source: { en: 'filmstrip, frames 63 and 76', ru: 'диафильм, кадры 63 и 76' }
	},
	'color-vowel-table': {
		title: { en: 'One letter, many colors', ru: 'Одна буква — разные цвета' },
		text: {
			en: 'Poets and scholars colored letters each in their own way: А is black for Rimbaud, white for Bely, pink for Zhuravlev, yellow for Yuryev. Only О is red for several of them.',
			ru: 'Поэты и учёные красили буквы по-своему: «а» у Рембо чёрная, у Белого белая, у Журавлёва розовая, у Юрьева жёлтая. Только «о» красная сразу у нескольких.'
		},
		note: {
			en: 'Rimbaud’s letters are French, the others are Russian. In the survey some letters got two colors. The black letter of Khlebnikov is hard to read in the frame.',
			ru: 'У Рембо буквы французские, у остальных русские. В опросе некоторые буквы получили по два цвета. Чёрная буква Хлебникова в кадре читается плохо.'
		},
		source: { en: 'filmstrip, frame 96', ru: 'диафильм, кадр 96' }
	},
	'color-verse': {
		title: { en: 'Rhythm of a verse', ru: 'Ритм стиха' },
		text: {
			en: 'A stressed syllable is twice as wide as the others, and all lines have one scale. So it is seen that both lines of The Twelve have the same length and nearly the same step. Even bars suit a march; in a soft verse the stressed vowel swells and its neighbors lie on it.',
			ru: 'Ударный слог вдвое шире остальных, а масштаб у всех строк один. Поэтому видно, что обе строки «Двенадцати» одной длины и шагают почти одинаково. Маршу подходят ровные полосы, а в мягком стихе ударная гласная разрастается, и соседние ложатся на неё.'
		},
		note: {
			en: 'Yuryev does not explain the rhythm in words; the proportion is measured on his picture. Gaps separate words and are not pauses. Real speech is freer than two lengths.',
			ru: 'Словами Юрьев ритм не объясняет, пропорция измерена по его рисунку. Просветы отделяют слова и не означают пауз. Живая речь свободнее, чем две длительности.'
		},
		source: { en: 'filmstrip, frame 97', ru: 'диафильм, кадр 97' }
	}
};
