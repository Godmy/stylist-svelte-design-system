# stylist-svelte-design-system

Общая основа библиотеки: дизайн-токены, тема, типографика, компоновка, локализация и сущности трёх языков документа — HTML, SVG и MathML.

## Локализация интерфейса — 2026-12-19

Проверены 245 production-компонентов восьми доменов. Собственные тексты theme,
layout и svg подключены к LocaleProvider через десять новых каталогов
`const/record/*-message` (59 сообщений en/ru). Существующие каталоги localization
сохранены. Подписи из props/snippets, названия пользовательских цветов/схем,
нормативные HTML/MathML-данные и технические диагностические сообщения имеют
своего владельца; они не считаются встроенными подписями интерфейса.

| Домен                    | Поддержка языка                                                                                           |
| ------------------------ | --------------------------------------------------------------------------------------------------------- |
| theme                    | Режимы, настройки, встроенные схемы, палитра и boolean controls; пользовательские подписи имеют приоритет |
| layout                   | Открытие/закрытие меню, доступные имена баннера; timeline использует useFormat                            |
| svg                      | Имена флагов и playback controls; callbacks и значения timeline сохраняются                               |
| localization             | Существующие controls, fallback/plurals, own-property lookup и общий загрузчик seed                       |
| typography, html, mathml | Текст передаётся через props/snippets/узлы; языковой контекст наследуется                                 |
| design-token             | Числа, CSS units и машинные ключи токенов сохраняют свои значения                                         |

`localization/function/resolve/translation-pack` экспортирует
`resolveTranslationPack(locale, tables?)`: пакет сообщений из публичного seed
или совместимых таблиц после экспорта переводческой БД. Подключение пакета к
LocaleProvider выполняется один раз; последующие совместимые обновления seed
меняют подписи по стабильным ID. Схема подключения описана в
[localization](localization/README.md#публичный-seed-в-проекте).

Публичный seed синхронизирован штатным `yarn locale:seed`. Проверка типов восьми
доменов: 0 ошибок/предупреждений. Полный запуск tests design-system: 47 файлов,
1546 тестов, 1542 passed и 4 failed. Все четыре failures — известная проверка
identity внешних каталогов kanban, scrum, skalar и stylist-preview; их ID здесь
не изменялись. Индексация, package build и публикация в этой итерации не запускались.

Первичные аудиты всех **восьми доменов** выполнены 2026-12-18. Документация согласована **2026-12-19** по этим результатам. Анализ завершён; замечания остаются открытыми до исправлений и проверок. Это обновление затрагивает только README.

## Домены и Git-владельцы

Физическая группировка modules/design-system не добавляет уровень к логическому адресу: `$stylist/<domain>/<cluster>/<joint>/<family>`. Design-system зарегистрирован подмодулем umbrella stylist-svelte. Вложенные Git-границы определяются его .gitmodules.

| Домен / README                         | Ответственность                                                                   | Git-владелец                                   | Замечания                                  |
| -------------------------------------- | --------------------------------------------------------------------------------- | ---------------------------------------------- | ------------------------------------------ |
| [design-token](design-token/README.md) | Палитры/шкалы, token types, аудит CSS variable coverage                           | stylist-svelte-design-system                   | [DT](../../.docs/backlog/design-token.md)  |
| [color](color/README.md)               | Цветоряд, спектр, цветовой круг, смешение, цвет в музыке и письме                 | stylist-svelte-design-system                   | —                                          |
| [html](html/README.md)                 | Native wrappers/recipes, HtmlNode, validator/serializer, skin и story contracts   | stylist-svelte-design-system                   | [HTML](../../.docs/backlog/html.md)        |
| [localization](localization/README.md) | Locale context, messages/plurals, Intl formatting, direction и редактор переводов | stylist-svelte-design-system                   | [LOC](../../.docs/backlog/localization.md) |
| [mathml](mathml/README.md)             | MathML primitives, MathmlNode и математические композиции                         | stylist-svelte-mathml, вложенный подмодуль     | [MML](../../.docs/backlog/mathml.md)       |
| [svg](svg/README.md)                   | SVG primitives/assets, Icon/Flag, SvgNode и timeline/playback                     | stylist-svelte-svg, вложенный подмодуль        | [SVG](../../.docs/backlog/svg.md)          |
| [theme](theme/README.md)               | Семантика темы, CSS emission, provider/context, режим и общие DSIAP-типы          | stylist-svelte-theme, вложенный подмодуль      | [TH](../../.docs/backlog/theme.md)         |
| [typography](typography/README.md)     | Текстовые компоненты, shared text slots и TYPOGRAPHY_PRESET                       | stylist-svelte-typography, вложенный подмодуль | [TYP](../../.docs/backlog/typography.md)   |
| [layout](../layout/layout/README.md)             | Компоновка/поверхности, landing/framework layouts и shared contracts              | stylist-svelte-layout, модуль `modules/layout`     | [LAYOUT](../../.docs/backlog/layout.md)    |

Development, aliases, индексация, sandbox discovery, tests и упаковка управляются umbrella. Наличие source-адреса или generated export не подтверждает доступность сущности в опубликованном tarball. Исходное извлечение модуля из stylist-svelte связано с коммитом afb6258628fba28b6a9bfec6b959f1ea9dd3e4ea; это историческая справка, не текущая ревизия всех вложенных репозиториев.

## Границы ответственности и зависимости

| Поставщик    | Потребители / тип связи                                                                                 | Что сохранять                                                                                       |
| ------------ | ------------------------------------------------------------------------------------------------------- | --------------------------------------------------------------------------------------------------- |
| design-token | Theme values/emitter, typography preset/resolver, types и story controls mathml/svg/layout/localization | Ключи/значения шкал, CSS units, source addresses; CSS-потребители могут не иметь прямого TS-import  |
| theme        | DSIAP types/slots в recipes, runtime/context helpers и emitted CSS vars                                 | Направление сборки, реактивность, lifecycle, canonical variable names                               |
| html         | Wrappers в theme/typography/layout/localization; story/layer contracts; SVG/MathML foreign roots        | DOM attrs/events, namespace, snippets, story content/context и порядок слоёв                        |
| typography   | TYPOGRAPHY_PRESET → HTML_STYLE; text components → layout; SlotTypography → svg/localization             | Preset/skin, inheritance, props и доступные имена                                                   |
| svg          | Icon/Flag в layout/localization и других доменах                                                        | Source/package imports, query suffixes, lazy assets, namespace и accessible names                   |
| localization | useMessage/MessageCatalog/useFormat во многих репозиториях, включая timeline layout                     | Persisted catalog IDs, fallback/plurals, locale/timeZone и seed sync                                |
| layout       | Shared behaviors/slots/managers и framework layouts во многих репозиториях                              | Consumers, finite numeric inputs, layout data и focus lifecycle                                     |
| mathml       | Собственные components/stories и инфраструктурное обнаружение sandbox                                   | MathmlNode, serializer/validator, font/size CSS; обычных внешних статических imports аудит не нашёл |

Production type/value imports, story/test imports, generated re-exports и CSS contracts учитываются отдельно в доменных README. Реестры потребителей имеют разный охват; их числа нельзя складывать в общий уникальный итог. Встречные связи html/theme/typography на уровне репозиториев не доказывают cycle конкретных модулей; полный транзитивный cycle analysis не выполнялся.

```mermaid
flowchart LR
  Tokens[design-token values] --> Emission[theme CSS emitter]
  Tokens --> Preset[typography preset]
  Preset --> Skin[html skin]
  Emission --> Visual[CSS consumers in components]
  Skin --> Visual
  DSIAP[theme contracts and DSIAP types] --> Recipes[domain recipes]
  HTML[html native wrappers] --> Components[theme / typography / layout / localization UI]
  Recipes --> Components
  Locale[localization context and hooks] --> Components
  Assets[svg Icon and Flag] --> Components
  Foreign[HtmlSvg / HtmlMath with Snippet] --> Trees[separate SVG and MathML compositions]
```

Стрелки показывают поставку данных/контрактов. HTML, SVG и MathML сохраняют отдельные модели узлов: HtmlNode не является универсальным деревом всех namespace. HtmlSvg/HtmlMath предоставляют нативный корень со Snippet, а дочерние сущности принадлежат соответствующему домену.

## Зафиксированные результаты проверок

Это результаты аудитов **2026-12-18**, а не новый запуск текущего checkout. Прохождение существующего теста не закрывает замечания backlog. Подробности компиляции, probes, границы browser-проверок и команды находятся в доменных README.

| Домен        | Записанный результат                                        | Ограничение / незакрытый результат                                                                           |
| ------------ | ----------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------ |
| design-token | 2 файла, 9 passed                                           | Snapshot coverage проверяет имена, не значения/контраст/каскад; общий build не запускался                    |
| mathml       | 6 файлов, 54 passed                                         | Compiler server прошёл; real-browser layout и hydration не подтверждены                                      |
| svg          | 6 файлов, 47 passed                                         | Compiler server и XML-разбор 890 assets прошли; общий render всех stories и browser playback не подтверждены |
| html         | 8 файлов, 224 passed                                        | Client/server compile прошёл; check-html-domain завершился кодом 1 из-за alias resolution в SSR              |
| theme        | В отдельных запусках 5 файлов, 49 passed                    | Два integration runs прерваны без результата; strict parse generateCSS не прошёл                             |
| typography   | 4 файла, 58 passed                                          | Client/server compile прошёл; numeric/prototype defects подтверждены probes                                  |
| layout       | 4 файла, 124 passed                                         | Client/server compile прошёл; graph/matrix/numeric/date/Border defects подтверждены probes                   |
| localization | 11 suites: 9 passed, 2 failed; 788 tests passed, 128 failed | 124 failures seed sync, 4 catalog identity; render suites прошли                                             |

Общие tsc/lint/build, полный browser/SSR/hydration проход, standalone/package interoperability и публикация этим набором не подтверждены. В обновлении документации 2026-12-19 тесты, audits, генераторы, сборки и DB operations не запускались.

## Порядок совместных исправлений

1. Выбрать строку backlog и Git-владельца. Подтверждённые defects и вопросы о контракте имеют разные критерии закрытия.
2. Для runtime defects воспроизвести сценарий и исправить результат: resolver/serializer lookups, numeric boundaries, listeners/context/storage, CSS emission и focus lifecycle. Добавить содержательную регрессию.
3. Для адресов/типов/шкал согласовать целевую модель и найти актуальных прямых consumers/CSS references. Исторические реестры помогают начать, но не заменяют impact scan перед миграцией.
4. Обновить реализацию и consumers в репозиториях-владельцах. При переносах отдельно передать generated exports/catalog штатному механизму; generated barrels вручную не редактировать.
5. Проверить затронутые domains по карте зависимостей. Для token/CSS changes пройти цепочку design-token → theme emission → skin/components, включая mathml fallback и svg canonical names.
6. Для localization сначала согласовать IDs/каталоги с владельцами, затем отдельным действием обновить public seed и проверить diff. Не менять persisted IDs только ради heuristic теста.
7. Отдельно зафиксировать проверки, генерацию, состояние публикации и приёмку. Строка backlog закрывается после фактического исправления и соответствующей проверки.

## Чек-лист общего прохода

- [x] Описаны все восемь доменов и реальные Git-границы.
- [x] Для каждого домена есть README, чек-лист и таблица замечаний в .docs/backlog.
- [x] Сведены известные dependencies, CSS/data flows и владельцы связанных исправлений.
- [x] Сохранены успешные, неуспешные и незавершённые результаты предыдущих проверок.
- [ ] Исправить замечания и выполнить регрессии по критериям backlog.
- [ ] После миграций актуализировать consumers, generated exports/catalog и необходимые snapshots/seed отдельными действиями.
- [ ] Выполнить общие checks и browser/SSR/hydration/accessibility проверки после исправлений.
- [ ] Отдельно проверить публикуемый пакет; публикация и deployment требуют самостоятельного результата.
