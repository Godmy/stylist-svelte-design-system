import seed from '$stylist/localization/data/json/translation-seed/index.json';
import { LOCALIZATION_PLURAL_CATEGORY } from '$stylist/localization/const/array/plural-category';
import type { MessageValue } from '$stylist/localization/type/alias/message-value';
import type { TranslationTables } from '$stylist/localization/type/object/translation-tables';

/** LocaleProvider message pack from the public seed or compatible reviewed DB-exported tables. */
export function resolveTranslationPack(
	locale: string,
	tables: TranslationTables = seed.tables
): Record<string, MessageValue> {
	const active = new Map(
		tables.locale.filter((row) => row.enabled === 1).map((row) => [row.code, row])
	);
	let selected = active.get(locale) ?? active.get(locale.split('-')[0]!) ?? active.get('en');
	const chain: string[] = [];
	while (selected && !chain.includes(selected.code)) {
		chain.push(selected.code);
		selected = selected.fallback ? active.get(selected.fallback) : undefined;
	}
	const indexed = new Map<string, Map<string, string>>(chain.map((code) => [code, new Map()]));
	for (const row of tables.translation) {
		if (row.status !== 'untranslated' && row.locale !== 'en')
			indexed.get(row.locale)?.set(row.node_id, row.value);
	}
	const messages: Record<string, MessageValue> = Object.create(null);
	for (const node of tables.node) {
		if (node.kind !== 'text' || node.removed_at || node.source === null) continue;
		const value =
			chain.map((code) => indexed.get(code)?.get(node.id)).find((text) => text !== undefined) ??
			node.source;
		if (node.plural !== 1) {
			messages[node.id] = value;
			continue;
		}
		const forms: unknown = JSON.parse(value);
		if (
			!forms ||
			typeof forms !== 'object' ||
			Array.isArray(forms) ||
			!Object.hasOwn(forms, 'other') ||
			Object.entries(forms).some(
				([key, text]) =>
					!(LOCALIZATION_PLURAL_CATEGORY as readonly string[]).includes(key) ||
					typeof text !== 'string' ||
					!text.trim()
			)
		) {
			throw new Error(`Invalid plural message in translation pack: ${node.id}`);
		}
		messages[node.id] = forms as MessageValue;
	}
	return messages;
}
