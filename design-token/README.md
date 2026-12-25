# design-token

Согласование документации **2026-12-19**: первичные аудиты всех восьми доменов завершены. [Общий обзор design-system](../README.md) содержит карту ответственности и результаты проверок. Карта ниже отражает существующие аудиты; новый полный граф потребителей не строился.

Домен базовых дизайн-токенов: палитры, шкалы размеров и типографики, параметры движения, границ, теней и слоёв. Также содержит независимый аудит использования CSS custom properties потребителями.

Первичный аудит: **2026-12-18**. Замечания и критерии будущих исправлений: [backlog design-token](../../../.docs/backlog/design-token.md).

Документация дополнена **2026-12-19** по результатам аудитов mathml, svg, html, theme, typography, layout и localization от 2026-12-18. Это уточнение связей и порядка проверки; исходники и результаты первичного аудита не изменялись.

## Граница и ответственность

Физический адрес: `modules/design-system/design-token`. Логический адрес сущности: `$stylist/design-token/<cluster>/<joint>/<family>`.

Это домен внутри репозитория `modules/design-system`, зарегистрированного подмодулем в корневом `.gitmodules`. Сам `design-token` не зарегистрирован отдельным подмодулем в `modules/design-system/.gitmodules`.

Домен владеет определениями токенов. Выбор темы, семантическое назначение цветов, CSS emitter и provider принадлежат `theme`; HTML skin — `html`; типографические пресеты — `typography`; редактор токенов — `sandbox/token`. В производственных файлах домена нет импортов других доменов или внешних пакетов. Интеграционные тесты используют `html` и `theme`.

## Состав

До добавления этого README: 86 файлов, из них 66 файлов сущностей, 16 сгенерированных агрегаторов, два тестовых файла и два файла данных. Компонентов и классов нет; требования к Svelte state и stories здесь неприменимы.

| Кластер / joint      | Сущностей | Содержимое                                                                                                                                                                                                                                                                      |
| -------------------- | --------: | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `data/json`          |         1 | `html-requirement`: снимок ссылок HTML skin на CSS-переменные, имена, правила и план покрытия                                                                                                                                                                                   |
| `data/md`            |         1 | `coverage`: историческое описание интеграции HTML skin и preview                                                                                                                                                                                                                |
| `const/array`        |         7 | `color-tone`, `direction`, `shape`, `size`, `size-px`, `size-rem`, пустой `token-value`                                                                                                                                                                                         |
| `const/object`       |        19 | `animation`, `border-radius`, `border-width`, `color`, `duration`, `easing`, `font-family`, `font-size`, `font-size-relative`, `font-weight`, `gradient-custom`, `gradient-linear`, `gradient-radial`, `letter-spacing`, `line-height`, `opacity`, `radius`, `space`, `z-index` |
| `const/record`       |         5 | `elevation`, `html-requirement`, `spacing`, `token-alias`, `transition`                                                                                                                                                                                                         |
| `const/scale`        |         9 | `color-amber`, `color-blue`, `color-gray`, `color-green`, `color-neutral`, `color-orange`, `color-red`, `color-slate`, `color-teal`                                                                                                                                             |
| `const/preset`       |         4 | `content-size`, `density`, `focus`, `html-supplement`                                                                                                                                                                                                                           |
| `const/value`        |         1 | `font-family-math`                                                                                                                                                                                                                                                              |
| `type/alias`         |        17 | Типы `Token*`, выводимые из массивов, ключей или значений констант                                                                                                                                                                                                              |
| `type/struct`        |         1 | `DesignTokenUsage`: имя переменной и контекст её использования                                                                                                                                                                                                                  |
| `interface/contract` |         1 | `ContractDesignTokenStyleRule`: target, state, pseudo, media и declarations                                                                                                                                                                                                     |
| `function/resolve`   |         1 | `resolveStyleTokenUsage`: извлечение ссылок `var(...)`, включая вложенные fallback                                                                                                                                                                                              |
| `function/check`     |         1 | `checkStyleTokenCoverage`: уникальные required, emitted и missing по именам                                                                                                                                                                                                     |
| `test/unit`          |   2 файла | `token-scale` и интеграционный `html-coverage`                                                                                                                                                                                                                                  |

Суммарно в `const` — **45** сущностей.

### Токены из layout — 2026-12-25

Из `layout` перенесены 48 сущностей: 22 массива (`const/array`), 2 словаря (`const/map`: `aspect-ratio`, `cursor`) и 24 типа (`type/alias`). Таблица выше описывает состав до переноса.

- Имена сохранены, меняется только домен адреса: `$stylist/layout/const/array/orientation` → `$stylist/design-token/const/array/orientation`.
- Исключение — `shape`: в `design-token` уже был `TOKEN_SHAPE` (`circle`, `square`, `rounded`, `none`) для иконок. Девять геометрических фигур из `layout` получили адрес `shape-figure` и имена `TOKEN_SHAPE_FIGURE`, `TokenShapeFigure`.
- `const/array/density` (`TOKEN_DENSITY`: `default`, `compact`, `spacious`) — варианты свойства компонента; `const/preset/density` (`DESIGN_TOKEN_DENSITY`) — отступы темы. Это разные сущности.
- `overlay-layout-align` — единственный перенесённый тип без константы: union записан прямо в типе.

## Основные соглашения

- `TOKEN_SPACE`, `TOKEN_RADIUS`, `TOKEN_FONT_SIZE`: шаг `0.25rem`; половина шага записывается через дефис (`3-5` → `0.875rem`). Описание шага как 4px предполагает корневой размер шрифта 16px.
- `TOKEN_BORDER_RADIUS` сохраняет именованную шкалу; `TOKEN_RADIUS` предоставляет числовую. Они сосуществуют, автоматической взаимосвязи между ними нет.
- Палитры содержат десять ступеней: 50 и 100–900. Адреса палитр: `const/scale/color-<color>`.
- `RECORD_SPACING` строится из `TOKEN_SIZE_REM`. `RECORD_TOKEN_ALIAS` хранит совместимость старых имён CSS-переменных.
- Типы неоднородны по смыслу: например, `TokenFontSize` — ключ шкалы, `TokenDuration` — CSS-значение, `TokenSizeRem` — элемент массива. Перед использованием следует читать конкретное определение.
- Аудит покрытия проверяет наличие имён, а не корректность значений, каскада или контрастности. Даже ссылка во fallback считается отдельным требованием; это намеренное поведение текущего контракта.

## Потоки данных и потребители

```mermaid
flowchart LR
    A[const: палитры и шкалы] --> B[type: Token*]
    A --> C[theme: семантика и CSS emitter]
    A --> D[typography: пресеты / layout: параметры]
    E[interface: StyleRule] --> F[function: resolveStyleTokenUsage]
    F --> G[function: checkStyleTokenCoverage]
    H[html: HTML_STYLE] --> F
    C --> G
    I[data/json: HTML snapshot] --> J[const: HTML_REQUIREMENT]
    J --> K[test: html-coverage]
    G --> K
```

Это потоки использования данных; импорт типов из `interface` в `function` направлен по ADR-005. Связи с HTML_STYLE и theme emitter в нижней части схемы относятся к проверке покрытия: они не означают production-import этих доменов в design-token.

## Зависимости и влияние изменений

Первичные аудиты семи соседних доменов завершены. Ниже сведены подтверждённые ими связи с design-token. Направление «потребитель → design-token» означает импорт токенов или типов; CSS-связи и test-only зависимости указаны отдельно.

Git-владельцы определяются `.gitmodules`: **design-token, html и localization** находятся в одном репозитории `stylist-svelte-design-system`; **mathml, svg, theme, typography и layout** — отдельные embedded repositories. Изменение нескольких доменов одного владельца и миграция между Git-репозиториями требуют разного учёта изменений.

| Потребитель / владелец                                                   | Подтверждённая связь                                                                                                                                                                                | Что перепроверять при изменении design-token                                                                                                             |
| ------------------------------------------------------------------------ | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | -------------------------------------------------------------------------------------------------------------------------------------------------------- |
| [theme](../theme/README.md) / stylist-svelte-theme                       | Production imports палитр, размеров, типографики, движения и других шкал; CSS emitter превращает значения в переменные темы                                                                         | Light/dark emission, имена CSS vars, типы theme, соответствие alias и числовых/именованных шкал; именно здесь проверяется превращение токена в CSS       |
| [typography](../typography/README.md) / stylist-svelte-typography        | Production preset/resolver values и token types; token arrays в story controls                                                                                                                      | TYPOGRAPHY_PRESET, font-family/font-size/line-height/weight/spacing, custom CSS fallbacks, соответствие controls типам                                   |
| [layout](../../layout/layout/README.md) / stylist-svelte-layout                    | Production types size/space/color-tone и значения animation/duration/easing; story controls; CSS scales через theme                                                                                 | Recipes, responsive spacing и размеры, длительности/кривые, stories и доступность CSS vars в теме                                                        |
| [svg](../svg/README.md) / stylist-svelte-svg                             | Production types size/tone/shape; token values для controls; CSS scales через theme                                                                                                                 | Icon sizing/shapes, story controls и согласованность canonical vars с локальными fallback                                                                |
| [mathml](../mathml/README.md) / stylist-svelte-mathml                    | Production type TokenFontSize, значения шкалы в двух stories; font-math и font-size через theme CSS                                                                                                 | Все 12 CSS size-селекторов и rem fallback: на момент аудита совпадали с TOKEN_FONT_SIZE, но копируются вручную; смена TS-типа сама CSS не синхронизирует |
| [localization](../localization/README.md) / stylist-svelte-design-system | Production types color-tone/size для LanguageSelector; token arrays в story controls                                                                                                                | Props LanguageSelector, допустимые controls и CSS размеров/цветов; locale/message/seed contracts сами по себе не принадлежат design-token                |
| [html](../html/README.md) / stylist-svelte-design-system                 | Прямых production-imports design-token в html не найдено; HTML_STYLE использует TYPOGRAPHY_PRESET, CSS получает шкалы через theme; design-token integration tests импортируют HTML_STYLE и emitters | HTML skin, сохранение typography preset semantics, snapshot required vars и покрытие light/dark; это косвенная production-связь и отдельная test-связь   |
| sandbox/token / stylist-svelte-sandbox                                   | Известный потребитель TokenTokenValue, зафиксированный первичным аудитом DT-006                                                                                                                     | Модель редактора значений при изменении union/пустого TOKEN_TOKEN_VALUE; аудит всего sandbox этим не заявляется                                          |
| Umbrella stylist-svelte                                                  | Aliases, generated exports, test runner и scripts/write-design-token-coverage.mjs                                                                                                                   | Разрешение новых адресов, обновление экспортов штатным механизмом и отдельно HTML snapshot                                                               |

Это карта известных связей, а не полный реестр прямых потребителей design-token во всём workspace. Числа потребителей, приведённые в README соседей, относятся к их собственным API; складывать их в число потребителей токенов нельзя. Внешние приложения, npm tarball и полный транзитивный граф здесь не проверялись. Встречные связи репозиториев через tests/CSS не доказывают cycle отдельных production-модулей.

### Владельцы связанных замечаний

| Изменение / наблюдение                                                                                       | Где решать                                                           | Условие согласованного исправления                                                                                                           |
| ------------------------------------------------------------------------------------------------------------ | -------------------------------------------------------------------- | -------------------------------------------------------------------------------------------------------------------------------------------- |
| DT-001/002: вложенные адреса палитр и размещение сущностей; DT-005: точность типов Record                    | design-token, затем theme и остальные прямые потребители             | Выбрать допустимые family-адреса, обновить импорты и consumers; generated exports обновлять отдельно штатным механизмом                      |
| DT-007: animation/easing и border-radius/radius дублируют значения                                           | design-token с проверкой theme/layout                                | Закрепить отдельные роли либо общий источник и сохранить согласованные публичные контракты                                                   |
| [MML-010](../../../.docs/backlog/mathml.md): 12 ручных size-селекторов                                       | mathml совместно с design-token/theme                                | После смены TOKEN_FONT_SIZE проверить весь набор ключей и fallback, а не только успешность компиляции                                        |
| [SVG-014](../../../.docs/backlog/svg.md): неэмитируемые font-size-sm/radius-md/shadow-md/space-11 с fallback | svg совместно с theme/design-token                                   | Согласовать canonical names или документировать локальные параметры; не добавлять каждый component override в глобальную шкалу автоматически |
| [TYP-001](../../../.docs/backlog/typography.md): inherited keys при font-family lookup                       | typography                                                           | Исправить проверку собственных ключей в потребителе; наличие TOKEN_FONT_FAMILY не делает lookup через `in` корректным                        |
| [LAYOUT-010](../../../.docs/backlog/layout.md): inherited keys в Border maps                                 | layout                                                               | Исправить local lookup и custom CSS fallback; это не основание менять глобальные token values                                                |
| [LOC-001/002](../../../.docs/backlog/localization.md): seed sync и identity каталогов                        | localization, umbrella scripts и владельцы соответствующих каталогов | Не связывать эти failures с качеством токенов: они требуют отдельного исправления каталогов/seed                                             |

Полные формулировки и статусы остаются в backlog владельцев; эта таблица их не закрывает и не переносит ответственность в design-token.

## Чек-лист анализа домена

Отмеченный пункт означает, что проверка проведена, включая регистрацию найденных проблем. Он не означает отсутствие замечаний.

- [x] Определить владельца репозитория, границы домена и логические адреса.
- [x] Описать назначение, состав по кластерам и joints, данные и потребителей.
- [x] Проверить глубину адресов и размещение сущностей — DT-001, DT-002.
- [x] Проверить отдельные сущности, экспорты и скрытые объявления — DT-010.
- [x] Проверить импорты и направление сборки: обратных межкластерных зависимостей в производственных файлах не обнаружено.
- [x] Дополнить карту зависимостей результатами аудитов соседей: разделить production type/value imports, story controls, test-only и CSS-связи; указать Git-владельцев.
- [x] Проверить типизацию и согласованность шкал — DT-005, DT-006, DT-007.
- [x] Проверить функции аудита на граничных примерах — DT-003, DT-004.
- [x] Проверить расположение и содержание тестов; выполнить доступные тесты домена.
- [x] Проверить документацию и механизм обновления данных — DT-008, DT-009.
- [x] Зафиксировать замечания отдельно от реализации исправлений.
- [ ] При исправлениях согласовать целевые адреса, обновить потребителей и регенерировать затронутые агрегаторы штатным механизмом.
- [ ] Перед переименованием/переносом токена найти все прямые импорты и CSS-упоминания в затронутом workspace; карта выше не заменяет актуальный impact scan.
- [ ] При изменении значений проверить цепочку design-token → theme emitter → html/typography/layout/svg/mathml/localization, включая stories и fallback; при изменении только типов проверить декларации и recipes потребителей.
- [ ] При изменении HTML_STYLE или theme emission отдельно обновить HTML snapshot штатным скриптом и проверить diff: наличие имени не подтверждает корректное значение, контраст или визуальный результат.
- [ ] После исправлений повторить проверки и закрыть соответствующие строки backlog.

## Выполненные проверки

`yarn test:unit modules/design-system/design-token/test/unit` — **2 файла, 9 тестов пройдены** (2026-12-18). Первый запуск остановился на EPERM при обновлении кеша Vitest; повторный запуск вне песочницы прошёл.

Проверяются три числовые шкалы, именованные исключения, форма alias-имён, соответствие HTML snapshot живым правилам, покрытие light/dark emitters и вложенные fallback с экранированной точкой. Снимок содержит **63 правила, 129 ссылок, 61 уникальное имя**. Дополнительные одноразовые пробы функций подтвердили DT-003 и DT-004; постоянные тесты на эти случаи ещё не добавлялись.

Снимок обновляет корневой скрипт `scripts/write-design-token-coverage.mjs`; в рамках аудита он не запускался, поскольку записывает данные. Изменений исходного кода и агрегаторов нет. Общие lint, tsc, build, браузерная проверка CSS и публикация не выполнялись; прохождение тестов домена не подтверждает эти стадии.

При обновлении README 2026-12-19 использованы уже записанные результаты соседних аудитов; тесты design-token и соседей повторно не запускались. Исторический результат 9 passed не является новой проверкой текущего checkout. Проверяются форматирование документа, локальные ссылки и diff; исправления исходников, генерация snapshot/exports и публикация не входят в это обновление.
