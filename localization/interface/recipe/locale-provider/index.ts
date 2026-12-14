import type { ComputeIntersectAll } from '$stylist/theme/type/compute/intersect-all';
import type { Snippet } from 'svelte';
import type { LocaleCode } from '$stylist/localization/type/alias/locale-code';
import type { MessageValue } from '$stylist/localization/type/alias/message-value';

/** Provides the language of every component below it, like ThemeProvider provides the theme. */
export interface RecipeLocaleProvider extends ComputeIntersectAll<
	[
		{
			/** Current language; the site chooses it (URL, cookie, storage). Defaults to `en`. */
			locale?: LocaleCode;
			/** Language for keys missing in `locale`. Defaults to `en`. */
			fallback?: LocaleCode;
			/** IANA time zone for dates, e.g. `Europe/Moscow`. */
			timeZone?: string;
			/** ISO 4217 currency for money, e.g. `RUB`. */
			currency?: string;
			/**
			 * Texts of the current locale by `<id>#<key>`, where `id` is the component address: a
			 * language pack from the translation database or site overrides, e.g.
			 * `{ 'interaction/component/molecule/pager#next': 'Дальше' }`. They win over catalogs.
			 */
			messages?: Readonly<Record<string, MessageValue>> | ReadonlyMap<string, MessageValue>;
			/** Also set `lang` and `dir` on `<html>` (one provider per page should do it). */
			document?: boolean;
			class?: string;
			children?: Snippet;
		}
	]
> {}
