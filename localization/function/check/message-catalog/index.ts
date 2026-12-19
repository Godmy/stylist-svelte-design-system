import { LOCALIZATION_LOCALE_REQUIRED } from '$stylist/localization/const/array/locale-required';
import { TOKEN_TEXT_ROLE } from '$stylist/localization/const/array/text-role';
import type { LocaleCode } from '$stylist/localization/type/alias/locale-code';
import type { MessageCatalog } from '$stylist/localization/type/object/message-catalog';
import type { MessageValue } from '$stylist/localization/type/alias/message-value';

/**
 * Gaps of a catalog. `<locale>.<key>`: an `en` key missing in a required locale, an empty text
 * in any locale, plural forms without `other`, or a `{name}` placeholder unknown to `en`.
 * `role.<key>`: a key without a known TOKEN_TEXT_ROLE. An empty array means complete.
 */
export function checkMessageCatalog(
	catalog: MessageCatalog,
	required: readonly LocaleCode[] = LOCALIZATION_LOCALE_REQUIRED
): string[] {
	const gaps: string[] = [];
	const texts = catalog.text;
	const names = (value: MessageValue | undefined) =>
		new Set(
			(typeof value === 'string' ? [value] : Object.values(value ?? {})).flatMap((form) =>
				[...String(form).matchAll(/\{(\w+)\}/g)].map((match) => match[1]!)
			)
		);
	for (const key of Object.keys(texts.en)) {
		if (!(TOKEN_TEXT_ROLE as readonly string[]).includes(catalog.role[key] ?? ''))
			gaps.push(`role.${key}`);
	}
	for (const locale of new Set([...required, ...Object.keys(texts)])) {
		const messages = Object.hasOwn(texts, locale) ? texts[locale] : undefined;
		for (const key of Object.keys(texts.en)) {
			const value = messages && Object.hasOwn(messages, key) ? messages[key] : undefined;
			if (value === undefined) {
				if (required.includes(locale)) gaps.push(`${locale}.${key}`);
			} else if (
				typeof value === 'string'
					? !value.trim()
					: !Object.hasOwn(value, 'other') ||
						!value.other?.trim() ||
						Object.values(value).some((form) => typeof form !== 'string' || !form.trim())
			)
				gaps.push(`${locale}.${key}`);
			else {
				const known = names(texts.en[key]);
				if ([...names(value)].some((name) => !known.has(name))) gaps.push(`${locale}.${key}`);
			}
		}
	}
	return gaps;
}
