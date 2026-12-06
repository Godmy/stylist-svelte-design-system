# localization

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
