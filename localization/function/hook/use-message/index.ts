import { ManagerLocaleContext } from '$stylist/localization/class/manager/locale-context';
import { resolveMessage } from '$stylist/localization/function/resolve/message';
import type { MessageCatalog } from '$stylist/localization/type/object/message-catalog';

/**
 * Translator of one component: `const t = useMessage(PAGER_MESSAGE)`, then `t('next')` or
 * `t('page', { page, total })` in markup. Reads the provider on every call, so text follows
 * locale changes. The provider's `messages` (`<catalog.id>#<key>`) win over the catalog.
 */
export function useMessage<TKey extends string>(catalog: MessageCatalog<TKey>) {
	const context = ManagerLocaleContext.get();
	return (key: TKey, values?: Record<string, string | number>): string =>
		resolveMessage({
			catalog,
			key,
			values,
			locale: context.locale,
			fallback: context.fallback,
			overrides: context.messages
		});
}
