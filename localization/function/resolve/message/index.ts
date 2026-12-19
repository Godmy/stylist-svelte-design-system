import type { LocaleCode } from '$stylist/localization/type/alias/locale-code';
import type { MessageCatalog } from '$stylist/localization/type/object/message-catalog';
import type { MessageValue } from '$stylist/localization/type/alias/message-value';

/**
 * Text of one message: site or database entry `<catalog.id>#<key>` → catalog in `locale`, then
 * in its language (`ru-RU` → `ru`) → `fallback` → `en` → the key itself. Plural forms are
 * chosen by `values.count` with Intl.PluralRules; `{name}` placeholders take `values`, numbers
 * are formatted for the locale.
 */
export function resolveMessage<TKey extends string>(options: {
	catalog: MessageCatalog<TKey>;
	key: TKey;
	locale: LocaleCode;
	fallback: LocaleCode;
	/** Texts of the current locale by `<id>#<key>`, e.g. a language pack from the database. */
	overrides?: ReadonlyMap<string, MessageValue>;
	values?: Record<string, string | number>;
}): string {
	const { catalog, key, locale, fallback, overrides, values } = options;
	const { text: texts } = catalog;
	const lookup = (tag: string) => {
		const messages = Object.hasOwn(texts, tag) ? texts[tag] : undefined;
		return messages && Object.hasOwn(messages, key) ? messages[key] : undefined;
	};
	const language = locale.split('-')[0]!;
	const candidates: [LocaleCode, MessageValue | undefined][] = [
		[locale, overrides?.get(`${catalog.id}#${key}`)],
		[locale, lookup(locale)],
		[language, lookup(language)],
		[fallback, lookup(fallback)],
		['en', lookup('en')]
	];
	const found = candidates.find(([, candidate]) => candidate !== undefined);
	const usedLocale = found?.[0] ?? locale;
	const value: MessageValue = found?.[1] ?? key;
	const canonical = (() => {
		try {
			return Intl.getCanonicalLocales(usedLocale)[0] ?? 'en';
		} catch {
			return 'en';
		}
	})();
	let text: string;
	if (typeof value === 'string') text = value;
	else {
		const category = new Intl.PluralRules(canonical).select(Number(values?.count ?? 0));
		text = (Object.hasOwn(value, category) ? value[category] : undefined) ?? value.other;
	}
	if (!values) return text;
	return text.replace(/\{(\w+)\}/g, (match, name: string) => {
		const replacement = Object.hasOwn(values, name) ? values[name] : undefined;
		if (replacement === undefined) return match;
		return typeof replacement === 'number'
			? new Intl.NumberFormat(canonical).format(replacement)
			: replacement;
	});
}
