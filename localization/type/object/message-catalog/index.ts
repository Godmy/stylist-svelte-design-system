import type { LocaleCode } from '$stylist/localization/type/alias/locale-code';
import type { MessageValue } from '$stylist/localization/type/alias/message-value';
import type { TokenTextRole } from '$stylist/localization/type/alias/text-role';

/**
 * Texts of one component in the central translation catalog. `id` is the component address
 * `<domain>/<cluster>/<joint>/<family>`; each text is `<id>#<key>`. `role` gives every key its
 * kind. `text.en` is complete (it is the fallback and the source for translators); other
 * locales may be partial and fall back key by key.
 */
export type MessageCatalog<TKey extends string = string> = {
	readonly id: string;
	readonly role: Readonly<Record<TKey, TokenTextRole>>;
	readonly text: {
		readonly en: Readonly<Record<TKey, MessageValue>>;
		readonly [locale: LocaleCode]: Readonly<Partial<Record<TKey, MessageValue>>>;
	};
};
