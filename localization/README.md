# localization

Каталоги обнаруживаются по структуре `MessageCatalog` в `const/record/<family>/index.ts`;
суффикс `-message` необязателен. Для каталога одного компонента `id` равен адресу компонента.
Общий словарь нескольких потребителей использует собственный адрес
`<domain>/const/record/<family>`. ID каталогов уникальны; ключ перевода — `<id>#<key>`.

## Публичный seed в проекте

`resolveTranslationPack` из `localization/function/resolve/translation-pack`
принимает locale и необязательные `TranslationTables` (экспорт переводческой БД).
По умолчанию он читает `data/json/translation-seed/index.json`. Результат —
`Record<message-id, MessageValue>` для LocaleProvider.messages. Учитываются
enabled locales, региональный и цепочечный fallback, removed_at, untranslated
и CLDR plural objects. Циклическая fallback-цепочка завершается; повреждённые
plural payloads дают явную диагностическую ошибку.

```svelte
<script lang="ts">
	import LocaleProvider from '$stylist/localization/component/atom/locale-provider/index.svelte';
	import { resolveTranslationPack } from '$stylist/localization/function/resolve/translation-pack';
	let { locale, projectOverrides, children } = $props();
	const messages = $derived({ ...resolveTranslationPack(locale), ...projectOverrides });
</script>

<LocaleProvider {locale} {messages} document>{@render children()}</LocaleProvider>
```

Для совместимого экспорта БД передайте его `tables` вторым аргументом. После
однократного подключения обновление seed обновляет интерфейс по тем же ID.
Публичный seed не содержит закрытый admin: приватные пакеты подключаются
отдельно, после публичного пакета и перед переопределениями проекта.

В итерации 2026-12-19 исправлены own-property lookup в resolveMessage и
pickLocalized, подстановки inherited свойств, проверка пустых plural forms
и устаревшие ID в LocaleProvider story. Новые unit/render regression tests
проверяют региональный fallback, перенос правок из seed в UI и смену locale
у компонентов theme/layout/svg. Исторические результаты первичного аудита
ниже описывают состояние до этих исправлений.

## Согласование доменов — 2026-12-19

Первичные аудиты всех восьми доменов завершены. [Общий обзор design-system](../README.md) · [Backlog localization](../../../.docs/backlog/localization.md).

| Связь                                                                       | Совместная проверка при исправлении                                                      |
| --------------------------------------------------------------------------- | ---------------------------------------------------------------------------------------- |
| [html](../html/README.md): wrappers/controls/story/layers                   | Lang/dir, DOM refs, events и доступные имена selector/editor                             |
| [design-token](../design-token/README.md): size/color-tone types и controls | LanguageSelector props/CSS/controls; catalog/seed failures не относятся к токенам        |
| [theme](../theme/README.md), [typography](../typography/README.md)          | DSIAP/theme slots и SlotTypography; locale и theme contexts имеют отдельные lifecycle    |
| [svg](../svg/README.md): Icon/Flag                                          | Props и accessible names selector/switcher                                               |
| [layout](../../layout/layout/README.md): потребитель useFormat                        | Timeline labels при смене locale/timeZone; календарная span validation остаётся в layout |

Приоритет — LOC-003/004: resolver lookup и plural validation; затем identity каталогов и seed sync с их владельцами. Исторический запуск от 2026-12-18: 788 passed / 128 failed (124 seed, 4 catalog identity). Locale выбирает сайт, домен не читает URL/storage за него. При обновлении README tests/compiler/browser/build, seed generation и DB operations не запускались.

Язык компонентов библиотеки: перевод собственного интерфейса компонентов, форматы дат,
чисел и денег, направление письма. Контент (заголовки и тексты из props) переводит сайт;
для него есть тип `LocalizedText` и функция `pickLocalized`.

## Как это работает

```mermaid
flowchart LR
	site[Сайт: язык из URL, cookie или storage] --> provider[LocaleProvider]
	provider -->|context: locale, fallback, dir, timeZone, currency, messages| hook[useMessage / useFormat]
	db[(База переводов: пакет языка по ID)] -->|messages: &lt;id&gt;#&lt;key&gt;| provider
	catalog[Каталог компонента: const/record/&lt;family&gt;-message] --> hook
	hook --> text[Текст и форматы в разметке]
```

- **LocaleProvider** (`component/atom/locale-provider`) передаёт язык всем компонентам внутри, как
  ThemeProvider передаёт тему. Он ставит `lang` и `dir` на свою обёртку (`display: contents`);
  `document` дублирует их на `<html>`. Язык выбирает сайт, библиотека не читает storage, поэтому
  SSR рендерит сразу нужный язык.
- **Без провайдера** компоненты говорят по-английски (`LOCALIZATION_LOCALE_FALLBACK = 'en'`).
- **ID текста**: `<id>#<key>`, где `id` — адрес компонента `<domain>/<cluster>/<joint>/<family>`
  (`localization/component/organism/language-selector#placeholder`). По этому ID текст хранится
  в центральном каталоге переводов (базе данных) на всех языках.
- **Поиск строки** (`resolveMessage`): prop компонента → `messages` провайдера по `<id>#<key>`
  (одно обращение к `Map`) → каталог на текущем языке → на его базовом языке (`ru-RU` → `ru`) →
  `fallback` → `en` → сам ключ.
- **Тип текста** (`role`, `TOKEN_TEXT_ROLE`): `label`, `aria-label`, `placeholder`, `hint`,
  `title`, `action`, `value`, `status`, `empty`, `error`, `content`. Он говорит переводчику, где
  текст показан, и задаёт проверки в базе.
- **Множественное число**: значение-объект по категориям CLDR (`zero`, `one`, `two`, `few`,
  `many`, `other`), форма выбирается `Intl.PluralRules` по `values.count`. Русскому нужны `one`,
  `few`, `many`; арабскому — все шесть; китайскому — только `other`.
- **Подстановки**: `{name}`; числа форматируются для языка (`1 200`, `1,200`).
- **Направление**: `resolveTextDirection` — `rtl` для арабского, иврита, фарси, урду и др.

## Как сделать компонент локализуемым

1. Каталог компонента: `<домен>/const/record/<family>-message/index.ts`, одна константа
   `<DOMAIN>_<FAMILY>_MESSAGE`: `id` — адрес компонента, `role` — тип каждого текста, `text` —
   языки `en` (полный) и `ru` (полный); остальные языки живут в базе переводов:

   ```ts
   import type { MessageCatalog } from '$stylist/localization/type/object/message-catalog';

   export const PAGER_PAGER_MESSAGE = {
   	id: 'pager/component/molecule/pager',
   	role: { next: 'action', page: 'status', results: 'status' },
   	text: {
   		en: {
   			next: 'Next',
   			page: 'Page {page} of {total}',
   			results: { one: '{count} result', other: '{count} results' }
   		},
   		ru: {
   			next: 'Далее',
   			page: 'Страница {page} из {total}',
   			results: {
   				one: '{count} результат',
   				few: '{count} результата',
   				many: '{count} результатов',
   				other: '{count} результата'
   			}
   		}
   	}
   } as const satisfies MessageCatalog;
   ```

2. В компоненте: `const t = useMessage(<CATALOG>)` при инициализации, в разметке
   `t('next')`, `t('page', { page, total })`. Все `aria-label`, `placeholder`, `title`, подписи,
   пустые состояния и статусы — только через `t`.
3. Текстовый prop (`nextLabel`, `closeLabel`) остаётся необязательным и побеждает каталог:
   `{nextLabel ?? t('next')}`. Значения по умолчанию в `$props()` для текстов не пишутся.
4. Даты, числа, деньги — `const format = useFormat()`: `format.date(value, options)`,
   `format.number`, `format.money(minor, minorUnit, currency)`, `format.relative`. Никаких
   `'ru-RU'`/`'en-US'` и `toLocaleString()` без локали.
5. Раскладка — логические свойства (`margin-inline-start`, `inset-inline-end`, `text-align: start`),
   чтобы компонент работал справа налево.
6. Проверка: тест `test/unit/message-catalog` находит все каталоги рабочей папки и требует
   полноты `en` и `ru` (`LOCALIZATION_LOCALE_REQUIRED`), тип у каждого текста, плейсхолдеры из
   `en` и `id`, равный адресу компонента. После правки каталога — `yarn locale:seed`, иначе
   упадёт тест `test/unit/translation-seed`. В песочнице язык меняется настройкой «Language» на
   панели.

## Пакет языка и переопределения сайта

Сайт одним запросом получает из базы все тексты языка (`{ '<id>#<key>': value }`) и передаёт их
в `messages`; провайдер держит их в `Map`. Тот же проп принимает правки сайта:

```svelte
<LocaleProvider
	locale={data.lang}
	timeZone="Europe/Moscow"
	currency="RUB"
	messages={{ ...pack, 'pager/component/molecule/pager#next': 'Дальше' }}
	document
>
	{@render children()}
</LocaleProvider>
```

## База переводов: seed и эталон

Центральный каталог переводов — три таблицы:

| Таблица       | Строка                                                                                                              |
| ------------- | ------------------------------------------------------------------------------------------------------------------- |
| `locale`      | язык: `code`, `name`, `native_name`, `dir`, `fallback` (`pt-BR` → `pt` → `en`), `enabled`, `revision`               |
| `node`        | ID: компонент `<domain>/<cluster>/<joint>/<family>` или его текст `<id>#<key>` с `parent_id`, `role`, `source` (en) |
| `translation` | перевод текста на язык: `value`, `status` (`TOKEN_TRANSLATION`), `updated_by`, `updated_at`                         |

Seed `data/json/translation-seed/index.json` переносим: `schema` описывает таблицы (колонки `text`
или `integer`, ключи, ссылки, допустимые значения), `tables` — их строки ровно в том виде, в каком
они лежат в базе. Любой продукт создаёт такие же таблицы по `schema` (`yarn locale:sql` печатает
DDL) и вставляет строки.

```mermaid
flowchart LR
	code[Каталоги кода: ID, en, ru] -->|yarn locale:seed| seed[(seed JSON)]
	seed -->|yarn locale:db| db[(Эталонная SQLite)]
	db -->|yarn locale:dump| seed
	seed --> other[Другие продукты: те же таблицы]
```

- **Сейчас источник истины — seed.** `yarn locale:seed` сверяет его с каталогами кода: код задаёт
  ID и английский текст, seed хранит переводы. Новый текст приходит с переводами каталога
  (`updated_by: code`); изменённый английский переводит его переводы в `needs-review`; перевод из
  кода заменяет перевод в seed, только пока его никто не правил; ушедший из кода текст получает
  `removed_at`. Язык с изменениями получает `revision + 1`. `yarn locale:seed --check` и тест
  `test/unit/translation-seed` падают, если seed отстал от кода.
- **Эталонная база** строится из seed: `yarn locale:db` → `../.stylist/translation/reference.sqlite`
  (путь меняет `--db`). Круговой прогон seed → база → seed (`yarn locale:dump`) даёт тот же файл.
- **Потом эталоном станет таблица в базе**: переводчики правят её, а `yarn locale:dump` пишет seed
  для других продуктов.

## Состав

| Кластер     | Сущности                                                                                                                                                                              |
| ----------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `data`      | `data/json/translation-seed` — seed базы переводов (схема и строки `locale`, `node`, `translation`)                                                                                   |
| `const`     | `LOCALIZATION_LOCALE_FALLBACK`, `LOCALIZATION_LOCALE_REQUIRED`, `LOCALIZATION_LOCALE_RTL`, `LOCALIZATION_PLURAL_CATEGORY`, `TOKEN_TEXT_ROLE`, `LOCALIZATION_LOCALE_CONTEXT`, каталоги |
| `type`      | `LocaleCode`, `PluralCategory`, `PluralMessage`, `MessageValue`, `MessageCatalog`, `LocalizedText`, `TextDirection`, `TokenTextRole`                                                  |
| `interface` | `ContractLocaleContext`, `RecipeLocaleProvider`, `RecipeLocalePreview`                                                                                                                |
| `class`     | `ManagerLocaleContext`                                                                                                                                                                |
| `function`  | `resolveMessage`, `pickLocalized`, `resolveTextDirection`, `checkMessageCatalog`, `useLocale`, `useMessage`, `useFormat`, форматтеры `format*`                                        |
| `component` | `LocaleProvider`, `LocalePreview`, `LanguageSelector`, `LocaleSwitcher`, `TranslationEditor`, `CountryFlag`                                                                           |

## Компоненты домена

Эталон миграции: LanguageSelector, LocaleSwitcher, TranslationEditor и CountryFlag. Все тексты в
каталогах `const/record/<family>-message` (en, ru полные; ar, he для RTL-пресетов), стили в
`@layer localization` под `:where`, логические свойства, html-обёртки, id через `$props.id()`.
Тест `test/unit/style-layer` проверяет стили, `test/render/localized-components` — смену языка
в LocaleProvider.

- **LocaleSwitcher**: превью дат форматируется в _выбранной_ локали и поясе (явная локаль,
  `function/transform/format-date|format-time|format-date-time`), а подписи — на языке интерфейса.
  Невалидный код или пояс откатываются на значения провайдера.
- **TranslationEditor**: правки держатся локальным слоем поверх `texts` (prop не мутируется) и
  уходят в `onTranslationChange`. `onImport(file: File)` отдаёт выбранный `.json`: формат файла
  знает сайт. Кнопки импорта, экспорта и сохранения видны только с обработчиками.
- **CountryFlag**: доступное имя — страна на языке интерфейса (`Intl.DisplayNames`).
- `function/format-date-time` устарел (`@deprecated`): остаётся до следующей генерации barrel.

## Отложено

Шрифты для письменностей (`:lang(zh)`, `:lang(hi)`, `:lang(ar)`) в теме и зеркалирование
направленных иконок (`chevron-*`, `arrow-*`) в `dir="rtl"`.

## Аудит — 2026-12-18

Владелец — **stylist-svelte-design-system**, HEAD `fbbc1d8b0918`. Localization не зарегистрирован отдельным submodule в `.gitmodules` design-system: это домен внутри общего репозитория. [Замечания и порядок исправлений](../../../.docs/backlog/localization.md). Исходники и seed в ходе аудита не менялись.

### Инвентаризация

118 файлов до изменений документации: 61 production TS/Svelte, 10 stories, 11 test suites и один Svelte test harness, 32 generated re-export files, один ручной deprecated forwarding file, один JSON seed и README. Marker AUTO-GENERATED сам по себе недостаточен для классификации: часть агрегаторов содержит иной заголовок.

| Кластер / joint    | Состав                                                                                                                                                                                                       |
| ------------------ | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| data/json          | translation-seed: locale/node/translation tables и schema                                                                                                                                                    |
| const              | 6 array, 5 record-каталогов компонентов, 2 value (fallback и context key)                                                                                                                                    |
| type               | 6 alias: locale-code, message-value, plural-category, text-direction, text-role, translation; 6 object: country-flag, localized-text, message-catalog, plural-message, translatable-text, translation-locale |
| interface          | contract/locale-context, 6 recipe, 3 slot: language-selector-style-classes, locale-switcher-locale, number-format-options                                                                                    |
| function           | 14 функций: check/message-catalog; hook/use-locale,use-message,use-format; resolve/message,localized-text,text-direction; 7 transform/format-*                                                               |
| class/manager      | ManagerLocaleContext: Svelte context и defaults без provider                                                                                                                                                 |
| component/atom     | CountryFlag, LocaleProvider                                                                                                                                                                                  |
| component/molecule | LocalePreview                                                                                                                                                                                                |
| component/organism | LanguageSelector, LocaleSwitcher, TranslationEditor                                                                                                                                                          |
| state              | 5 соседних state.svelte.ts; LocalePreview обходится без state                                                                                                                                                |
| stories            | 6 ContractStory и 4 custom renders; показывают provider, смену локали, RTL, selector/editor                                                                                                                  |
| test               | 9 unit suites (включая проверки каталогов всего workspace) и 2 render suites; unit/style-layer и unit/message-catalog зависят от component и требуют пересмотра размещения                                   |

`function/format-date-time/index.ts` — отдельный legacy forwarding file с тремя ручными re-exports, а не корректный family-address или generated barrel. Его статус описан в LOC-007; документация выше о deprecated-пути не делает структуру допустимой.

### Зависимости между репозиториями

| Git-владелец / домен                        | Production                                            | Stories / tests                                                                          |
| ------------------------------------------- | ----------------------------------------------------- | ---------------------------------------------------------------------------------------- |
| stylist-svelte-design-system / html         | Native wrappers для всех 6 компонентов                | ContractStory (6 контрактов), HTML_LAYER_ORDER                                           |
| stylist-svelte-design-system / design-token | Color-tone и size types для LanguageSelector          | Token arrays для controls                                                                |
| stylist-svelte-theme / theme                | ComputeIntersectAll (6 recipes), theme и border slots | Совместимость DSIAP и theme vars                                                         |
| stylist-svelte-typography / typography      | SlotTypography через number-format-options            | Совместимость shared props                                                               |
| stylist-svelte-svg / svg                    | Icon и Flag                                           | Флаговые/иконные story-примеры                                                           |
| npm / runtime                               | svelte context/runes, svelte/elements, Intl API среды | Vitest, Testing Library, Svelte compiler                                                 |
| Umbrella scripts и все каталоги workspace   | Скрипты locale:seed / locale:dump вне домена          | Глобальные glob-проверки каталогов и seed: тест домена может падать из-за соседних repos |

Обратные зависимости: **697 production-файлов, 19 Git-владельцев** в modules/src текущего checkout. Подсчёт по AST import declarations для `$stylist/localization/` и `stylist-svelte/localization/`, исключены собственные файлы, stories и tests. Type/value — число import declarations, не отдельных имён; package .js imports учитывались как зависимости, доступность опубликованного tarball не проверялась.

| Git-владелец (путь)                | Файлов | Type imports | Value imports |
| ---------------------------------- | -----: | -----------: | ------------: |
| modules/science                    |    255 |          129 |           139 |
| modules/management                 |    114 |           51 |            84 |
| modules/information                |    101 |           48 |            60 |
| modules/customer                   |     70 |           35 |            46 |
| modules/architecture               |     50 |           24 |            26 |
| modules/global                     |     26 |           12 |            21 |
| modules/customer/auth              |     26 |           13 |            14 |
| modules/global/geo                 |     20 |           10 |            18 |
| modules/management/access-control  |      8 |            4 |             4 |
| modules/sandbox                    |      6 |            3 |             4 |
| modules/management/object-registry |      4 |            2 |             2 |
| modules/business/stuff             |      4 |            1 |             3 |
| modules/architecture/treejs        |      4 |            2 |             2 |
| modules/global/weather             |      2 |            1 |             1 |
| modules/global/maplibre            |      2 |            1 |             1 |
| modules/interaction                |      2 |            1 |             1 |
| modules/design-system/layout       |      1 |            0 |             1 |
| modules/business/school            |      1 |            0 |             1 |
| modules/business/admin             |      1 |            0 |             1 |

Наиболее частые точные адреса: useMessage — 338 declarations, MessageCatalog — 325, useFormat — 76; дополнительно есть package-alias imports. Поэтому resolver/catalog changes требуют проверки соседних доменов. Строковые упоминания, generated re-exports и внешние приложения в эти числа не входят. Полный cycle analysis не выполнялся.

### Чек-лист и фактические результаты

- [x] Определены Git-владелец, адреса, кластерный состав и поток provider → context → hooks → DOM/Intl; seed связан с внешним процессом синхронизации каталогов.
- [x] Прочитаны реализации функций, manager, компонентов/state, контракты, story-сценарии и tests; замечания отделены от вопросов о контракте.
- [x] Учтены исходящие зависимости и обратные потребители по Git-границам.
- [x] Проверены 203 статических `$stylist` imports по modules.json: все физические цели существуют, включая state.svelte.ts.
- [x] В памяти скомпилированы 11 Svelte-файлов (components, custom stories и harness) и 5 states, client/server, предупреждений нет. Это не общий type-check.
- [x] Запущен `yarn test:unit modules/design-system/localization/test --maxWorkers=2`: **9 suites passed, 2 failed; 788 tests passed, 128 failed, всего 916**. 124 failures — translation-seed; 4 — message-catalog identity. Render suites прошли.
- [x] Probes resolver/pickLocalized: prototype-ключи и placeholder; checkMessageCatalog: пустая plural one при непустой other не замечается.
- [ ] Исправить причины упавших tests согласованно с владельцами каталогов; затем обновить seed отдельным действием и повторить проверки.
- [ ] Добавить regression-сценарии для найденных дефектов, согласовать поведение document sync и invalid Intl inputs.
- [ ] Проверить keyboard/focus и SSR hydration LocaleSwitcher в настоящем браузере; now создаётся отдельно при server/client init.
- [ ] Выполнить общий type-check/build после исправлений. Генерация, DB operations, публикация и внешний browser audit сейчас не выполнялись.
