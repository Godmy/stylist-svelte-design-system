# html

## Согласование доменов — 2026-12-19

Первичные аудиты всех восьми доменов завершены. [Общий обзор design-system](../README.md) · [Backlog html](../../../.docs/backlog/html.md).

| Связь | Совместная проверка при исправлении |
| --- | --- |
| [typography](../typography/README.md): TYPOGRAPHY_PRESET → HTML_STYLE; wrappers → text components | Проверить preset/skin и DOM props отдельно; встречные repo imports не доказывают cycle конкретных модулей |
| [theme](../theme/README.md): DSIAP/CSS; [design-token](../design-token/README.md): косвенные шкалы | Required vars и snapshot после skin/emission changes; прямых production imports design-token в html аудит не нашёл |
| [svg](../svg/README.md), [mathml](../mathml/README.md) | Foreign roots, namespace, текст/атрибуты и round-trip; HtmlNode не универсальная модель всех трёх языков |
| [layout](../../layout/layout/README.md), [localization](../localization/README.md) | Wrappers/attrs/events, DOM refs, focus binding, lang/dir и native controls |

Сначала исправляются validator/serializer/DOM attrs и state/dialog defects с регрессиями; отдельно восстанавливается check-html-domain. Исторические 224 passed от 2026-12-18 сохраняются вместе с неуспешным запуском этого скрипта (код 1, alias resolution в SSR). При обновлении README tests/compiler/browser/build/generation не запускались.

Базовый домен нативных элементов HTML, корней встраиваемых SVG/MathML, сериализуемого HTML-дерева и его проверки/экспорта. Также владеет контрактом историй библиотеки, CSS skin и метаданными для редакторской палитры.

Первичный аудит: **2026-12-18**. [Замечания и критерии исправления](../../../.docs/backlog/html.md). Анализ завершает проход по HTML, SVG и MathML; исправления исходников ещё не выполнялись.

## Граница репозитория

Физический адрес: `modules/design-system/html`; логический: `$stylist/html/<cluster>/<joint>/<family>`. Отдельного `.git` и записи html в родительском `.gitmodules` нет: владельцем является [stylist-svelte-design-system](https://github.com/Godmy/stylist-svelte-design-system), а не отдельный Git-подмодуль html. HEAD владельца на момент анализа — **fbbc1d8b0918**. `svg` и `mathml` рядом с ним зарегистрированы как отдельные подмодули.

## Три языка документа и три варианта HtmlNode

Это две разные классификации, которые полезно учитывать при дальнейшем разборе архитектуры.

| Область | Что принадлежит html                                                                   | Что принадлежит соседнему домену                                                                        | Граница композиции                                                                                                  |
| ------- | -------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------- |
| HTML    | 113 HTML-тегов, их wrappers/recipes, валидация и экспорт HtmlNode                      | —                                                                                                       | HtmlNode описывает текст, HTML-элементы и outlet                                                                    |
| SVG     | HtmlSvg: нативный корень `<svg>`, recipe SVGAttributes, запись namespace svg в реестре | `svg`: примитивы, raw SVG, Icon/Flag и timeline; [аудит svg](../../../.docs/backlog/svg.md)             | HtmlSvg принимает Snippet. HtmlNode не описывает SVG-потомков; прямого production-import svg в html нет             |
| MathML  | HtmlMath: нативный корень `<math>`, recipe, запись namespace mathml                    | `mathml`: внутренние теги, MathmlNode, formula/matrix; [аудит mathml](../../../.docs/backlog/mathml.md) | HtmlMath принимает Snippet. MathmlNode — отдельное дерево, не вариант HtmlNode; production-import mathml в html нет |

`HTML_NAMESPACE = ['html', 'svg', 'mathml']` классифицирует записи реестра. Это не поле namespace у каждого HtmlElementNode и не универсальный renderer смешанных деревьев. Внутри svg/math проверка запрещает element/outlet children из HtmlNode. Custom stories этих корней используют буквальную SVG/MathML-разметку через Snippet.

| Вариант HtmlNode                     | Назначение                                                                                                                                                 |
| ------------------------------------ | ---------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `HtmlElementNode`, `kind: 'element'` | HtmlTag, attrs, id и упорядоченные children; id передаётся как data-html-node                                                                              |
| `HtmlTextNode`, `kind: 'text'`       | Текстовый лист `{ value: string }`, также используется типами mathml                                                                                       |
| `HtmlOutletNode`, `kind: 'outlet'`   | Место вставки Snippet в story context; не более одного на дерево. При строковой сериализации исчезает, поэтому перед итоговым экспортом его нужно заменить |

На одноразовых свежих SSR-пробах custom stories svg/math после HTML-разбора все потомки получили соответствующие namespace. Это подтверждение этих двух сценариев, не полная проверка SVG foreignObject, MathML annotation-xml и обратных переходов в HTML.

## Состав

До добавления этого README: **655 файлов** — 336 производственных TS/Svelte-файлов, 142 файла историй, 8 тестовых файлов, 165 generated aggregator, три JSON-файла и локальная документация `component/molecule/table/readme.md`. Корневой index.ts включён в число агрегаторов.

| Кластер / joint      | Сущности                                                                                                                                                        |
| -------------------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `data/json`          | `html-spec-snapshot`: локальный список тегов/источников; `html-node-sample`: пример дерева; `html-hydration-sample`: SSR fixtures script/style                  |
| `const/array`        | 9 массивов: html-block-shape, html-boolean-attribute, html-content, html-input-type, html-issue-code, html-layer-order, html-level, html-namespace, html-render |
| `const/record`       | HTML_ELEMENT: 115 записей (113 html + svg + math); HTML_INTERACTIVE_CONDITION                                                                                   |
| `const/preset`       | HTML_STYLE: 63 правила skin, использующие TYPOGRAPHY_PRESET                                                                                                     |
| `const/value`        | HTML_SKIN_SCOPE                                                                                                                                                 |
| `type/alias`         | 10: tag, node, attribute-value, block-shape, content, input-type, issue-code, level, namespace, render                                                          |
| `type/struct`        | 8: element-node, text-node, outlet-node, element-spec, node-issue, validation-context, validation-result, style-rule                                            |
| `interface/recipe`   | 139 recipes; каждый через ComputeIntersectAll                                                                                                                   |
| `interface/slot`     | html-text, story-control                                                                                                                                        |
| `interface/contract` | html-component и html-composite для редактора; story для всех доменов библиотеки                                                                                |
| `function/check`     | html-child, html-node, html-constraints, html-raw-text                                                                                                          |
| `function/create`    | html-block, html-block-list, html-story-node                                                                                                                    |
| `function/resolve`   | html-address, html-text, html-validation, html-style-selector                                                                                                   |
| `function/serialize` | html-attributes, html-raw-text, html-node, html-document, html-markup, html-stylesheet                                                                          |
| `function/transform` | html-outlet, html-text                                                                                                                                          |
| `function/script`    | applyHtmlAttributes для существующих DOM-узлов                                                                                                                  |
| `component/atom`     | 92 компонента: обычные leaf wrappers, 22 input-traits и внутренний raw-text renderer                                                                            |
| `component/molecule` | 22 компонента: списки, таблицы, media и другие схемы содержимого                                                                                                |
| `component/organism` | 21 компонент для flow-контента; у dialog локальный state                                                                                                        |
| `component/template` | head, body, node; у node локальный state                                                                                                                        |
| `component/page`     | html                                                                                                                                                            |
| Истории              | 139 contracts, 3 custom renders: node/svg/math                                                                                                                  |
| `test/unit`          | 5 suites: html-element, html-node, html-markup, html-outlet, html-stylesheet                                                                                    |
| `test/render`        | 3 suites: html-render, html-story, html-outlet                                                                                                                  |

Всего **139 компонентов**: 115 wrappers реестра + 22 input-traits + raw-text + node. Нет классов. Отдельные реализации находятся непосредственно в family; лишних уровней под собственными семействами не обнаружено. В просмотренных TS-файлах не найдено скрытых top-level const/type/interface/function/class вне generated aggregators; подготовка тестов находится внутри describe.

## Поведение и потоки данных

```mermaid
flowchart LR
    R[HTML_ELEMENT и INPUT_TYPE] --> V[checkHtmlNode / resolveHtmlValidation]
    R --> B[createHtmlBlockList: палитра редактора]
    N[HtmlNode] --> V
    N --> RN[Node: выбор wrapper и рекурсия]
    N --> S[serializeHtmlNode / Document / Markup]
    C[ContractStory: args, content, context] --> O[createHtmlStoryNode / transformHtmlOutlet]
    O --> N
    P[typography presets] --> SK[HTML_STYLE]
    SK --> CSS[serializeHtmlStylesheet]
    ROOT[HtmlHtml / HtmlHead / HtmlBody] --> DOM[существующие узлы документа]
```

Node выбирает wrapper по тегу, для input — по нормализованному type. Прямые tr при рендере table группируются в tbody для согласования с HTML parser. title/style/script/textarea получают данные из текстовых children через специальные props. Raw-text renderer сериализует весь style/script, оставляя Svelte markers снаружи содержимого.

HtmlHtml и HtmlBody не создают вложенные html/body: они рендерят children и эффектом применяют attrs к существующему документу. HtmlHead выводит children через svelte:head и меняет document.head. Их атрибуты применяются на клиенте; для самостоятельного HTML-файла предназначен serializeHtmlDocument.

Dialog управляет show/showModal/close через state, а native close сбрасывает bindable open. Требования к SSR open и переключению modal уже открытого dialog требуют отдельного решения, HTML-012.

Проверка возвращает известные структурные ошибки. `resolveHtmlValidation` намеренно выдаёт **invalid** или **unchecked**, а не подтверждение полной нормативной корректности. Локальный snapshot имеет updated 2026-10-09 / retrieved 2026-10-10; соответствие актуальному внешнему индексу WHATWG в этом аудите заново не проверялось. 44 registry entries имеют restricted=true.

## Межрепозиторные зависимости

Владельцы определены по корневому и вложенным `.gitmodules`; aliases сопоставлены с `modules.json`, `tsconfig.json` и moduleSources/moduleAliases. Наличие исходников не подтверждает наличие этих адресов в npm tarball.

| Внешняя область                                                                 | Владелец                                                                                             | Тип связи и адреса                                                                                                                                                                                    |
| ------------------------------------------------------------------------------- | ---------------------------------------------------------------------------------------------------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `theme`                                                                         | [stylist-svelte-theme](https://github.com/Godmy/stylist-svelte-theme), отдельный подмодуль           | **Production types:** `$stylist/theme/type/compute/intersect-all` в 139 recipes. **Test values:** ManagerThemeCSS, THEME_MODE_LIGHT/DARK в html-stylesheet                                            |
| `typography`                                                                    | [stylist-svelte-typography](https://github.com/Godmy/stylist-svelte-typography), отдельный подмодуль | **Production runtime:** `$stylist/typography/const/preset/typography` в HTML_STYLE. Поставка типографики для skin                                                                                     |
| `design-token`                                                                  | Тот же родительский design-system                                                                    | Прямых production-imports нет. **Косвенно:** typography preset → design-token; CSS skin читает vars, которые выпускает theme из этих шкал. Из design-token есть обратные integration tests HTML_STYLE |
| `svg`, `mathml`                                                                 | Отдельные подмодули stylist-svelte-svg / stylist-svelte-mathml                                       | Исходящих production-imports нет. Svg использует тип ContractStory и layer order в tests; MathML дополнительно использует production-типы HtmlTextNode/HtmlAttributeValue                             |
| `svelte`, `svelte/elements`                                                     | npm, зависимости umbrella                                                                            | Component/Snippet и native attributes; 137 declarations импорта svelte/elements. Runtime обеспечивается скомпилированными компонентами                                                                |
| `vitest`, `svelte`, `svelte/reactivity`, `lightningcss`, `node:fs`, `node:path` | npm/Node, конфигурация umbrella                                                                      | Тесты, DOM mounting/hydration, SvelteMap, CSS parser и проверки структуры файлов                                                                                                                      |

На уровне репозиториев есть двусторонние связи: html использует typography preset, а typography использует html wrappers; theme поставляет тип рецепта и использует html wrappers в собственных компонентах. Это не доказательство цикла исполнения конкретных модулей: preset/compute-типы нужно отличать от компонентов. В дальнейшем проверять адреса сущностей, а не только стрелки между репозиториями.

### CSS, stories и инфраструктура

- CSS skin строится отдельной функцией; нативные wrappers сами по себе skin не включают. По умолчанию scope — `[data-html-skin]`, scope:null означает всю страницу. Layers: html, typography, svg, mathml, layout, theme, localization. Selector specificity снижается через :where.
- Контракт provider — CSS-переменные цветов, font-family/size/weight/line-height/tracking, space/radius/border, opacity, motion, focus/density/content, elevation/z-index. Все используемые skin vars сверяются существующим тестом с theme emitter; fallback проверяется отдельно. Это CSS-зависимость, несмотря на отсутствие runtime-import theme в html.
- ContractStory/SlotStoryControl задают интерфейс между компонентами и sandbox: args/presets должны быть structured-cloneable; content — HtmlNode, context — дерево с одним outlet. Custom Snippet и DOM nodes не являются сериализуемыми args.
- Отдельного package.json нет: Yarn-команды, Vite globs, jsdom setup, aliases и упаковка принадлежат umbrella. `scripts/check-html-domain.mjs` компилирует client/server и проверяет свежий SSR, но текущий standalone-запуск ломается на `$stylist`; HTML-010.
- Сгенерированные index.ts не редактировались. Если понадобятся переносы/переименования, изменения реализаций, потребителей и штатная регенерация exports/catalog должны быть отдельными этапами.

### Обратные потребители

В `src` и `modules` вне html найдено **1532 файла с прямыми import declarations из html**, в **38 Git-границах**. Подсчёт сделан по TypeScript AST после извлечения script из Svelte, владелец — наиболее глубокий зарегистрированный подмодуль. Один файл может импортировать несколько сущностей. Production/stories/tests показаны отдельно, чтобы массовое использование ContractStory не выглядело runtime-зависимостью приложения.

| Репозиторий-владелец: Git-граница                   | Production-файлы | Stories | Tests | Всего |
| --------------------------------------------------- | ---------------: | ------: | ----: | ----: |
| `modules/interaction`                               |               69 |     208 |     2 |   279 |
| `modules/science`                                   |                7 |     127 |    14 |   148 |
| `modules/sandbox`                                   |               11 |      96 |     7 |   114 |
| `modules/information`                               |                1 |      88 |     0 |    89 |
| `modules/business/wbd`                              |                0 |      88 |     0 |    88 |
| `modules/business/sakartvelo`                       |                0 |      73 |     0 |    73 |
| `modules/design-system/layout`                      |               33 |      36 |     1 |    70 |
| `modules/architecture`                              |                2 |      64 |     0 |    66 |
| `modules/management`                                |                0 |      61 |     0 |    61 |
| `modules/business/travel`                           |                0 |      56 |     0 |    56 |
| `modules/global`                                    |                0 |      53 |     0 |    53 |
| `modules/customer`                                  |                0 |      51 |     0 |    51 |
| `modules/business/school`                           |                0 |      47 |     0 |    47 |
| `modules/design-system/mathml`                      |                3 |      32 |     2 |    37 |
| `modules/prototype`                                 |                0 |      32 |     0 |    32 |
| `modules/customer/auth`                             |                2 |      25 |     0 |    27 |
| `modules/design-system/theme`                       |                9 |      11 |     1 |    21 |
| `modules/prototype/motion`                          |                0 |      21 |     0 |    21 |
| `modules/business/booking`                          |                0 |      20 |     0 |    20 |
| `modules/design-system/typography`                  |                8 |       8 |     3 |    19 |
| `modules/business/spanish`                          |                0 |      17 |     0 |    17 |
| `modules/business/admin`                            |                0 |      15 |     0 |    15 |
| `modules/design-system` (другие собственные домены) |                6 |       6 |     2 |    14 |
| `modules/design-system/svg`                         |                0 |      13 |     1 |    14 |
| `modules/global/geo`                                |                4 |      10 |     0 |    14 |
| `modules/network/blog`                              |                6 |       6 |     0 |    12 |
| `modules/global/maplibre`                           |                4 |       6 |     0 |    10 |
| `modules/global/weather`                            |                3 |       6 |     0 |     9 |
| `modules/prototype/blender`                         |                0 |       9 |     0 |     9 |
| `modules/sandbox/tools`                             |                0 |       8 |     0 |     8 |
| `modules/business/cool-air`                         |                0 |       8 |     0 |     8 |
| `modules/business/stuff`                            |                0 |       6 |     0 |     6 |
| `modules/architecture/treejs`                       |                4 |       2 |     0 |     6 |
| `modules/prototype/scratch`                         |                0 |       5 |     0 |     5 |
| `modules/prototype/presentation`                    |                0 |       5 |     0 |     5 |
| `modules/management/access-control`                 |                0 |       4 |     0 |     4 |
| `modules/management/object-registry`                |                0 |       2 |     0 |     2 |
| `modules/business/yoga`                             |                0 |       2 |     0 |     2 |

Идентификаторы Git-границ здесь задают владельца, а не дополнительные уровни логического адреса. Нельзя приписывать, например, layout родительскому design-system, а object-registry — management.

ContractStory импортируется **1349** declarations через `$stylist`, `stylist-svelte` и суффикс index.js. Среди runtime-поверхностей — div (68), span (41), button (35), section (31), p (28). Данные, функции проверки/экспорта и recipes также имеют consumers. Query/hash и source/package варианты адресов нужно учитывать при миграции. Generated re-exports, динамически составляемые specifiers и внешние приложения не входят в эти числа.

## Чек-лист аудита

Отмеченный пункт означает проведённый анализ с регистрацией замечаний, не отсутствие проблем.

- [x] Определить физического Git-владельца и логические адреса.
- [x] Описать HTML/SVG/MathML-границы и отдельно варианты HtmlNode.
- [x] Посчитать компоненты, recipes, input-traits, stories, данные и тесты.
- [x] Проверить глубину адресов, hidden declarations, const joints и имена — HTML-006/007.
- [x] Проверить направление зависимостей и отличить repo-взаимосвязь от цикла модулей.
- [x] Учесть production type/runtime, stories/tests, CSS и инфраструктуру.
- [x] Найти обратных потребителей по наиболее глубоким Git-границам.
- [x] Проверить validator/serializer, raw text, outlet и применение DOM attrs — HTML-001–HTML-005/011.
- [x] Проверить state-контракты и dialog — HTML-008/012.
- [x] Проверить все 139 story contracts, их данные и контексты существующими тестами.
- [x] Выполнить 224 теста; compile client/server и свежие SSR-пробы.
- [x] Создать README и таблицу замечаний отдельно от исправлений.
- [ ] Исправить замечания, добавить регрессии и согласовать спорные контракты.
- [ ] При миграциях обновить consumers и штатно generated exports/catalog.
- [ ] Проверить реальные браузеры, полное смешанное дерево трёх namespace, accessibility, общий tsc/lint/build и npm-пакет.

## Фактические результаты

`yarn test:unit modules/design-system/html/test` — **8 файлов, 224 теста пройдены**. Сюда входят mount всех 115 registry wrappers, 22 input-traits, raw-text hydration, outlet, snapshot/recipe/story checks и skin CSS. Это не тест фактической отрисовки каждого story preset во всех браузерах.

Все **142 Svelte-файла** (139 компонентов + 3 custom renders) скомпилированы в client и server-режимах без ошибок/предупреждений. Свежие SSR outputs style/script совпали с html-hydration-sample; custom SVG/MathML stories после HTML parse имеют правильные namespace. Проверки выполнены отдельным временным Node loader с существующим alias resolver, без изменения исходников.

`yarn exec node scripts/check-html-domain.mjs` завершился с **кодом 1**: компиляция прошла, затем Node не нашёл пакет `$stylist` в сгенерированном SSR-модуле. Это отдельный незакрытый результат проверки, не маскируемый прохождением альтернативных проб.

Выполненные одноразовые пробы подтвердили prototype-ошибки, uppercase event attrs, потерю начального LF при HTML round-trip, неверное применение state к selector lists и частичное изменение DOM при ошибке attrs. Исходники, тесты и агрегаторы не менялись; созданы документация и временные `.tmp/html-review` артефакты существующего check-скрипта. Общие tsc/lint/build, standalone и публикация не выполнялись.
