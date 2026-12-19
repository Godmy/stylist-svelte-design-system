import { describe, expect, it } from 'vitest';
import { resolveTranslationPack } from '$stylist/localization/function/resolve/translation-pack';
import { resolveMessage } from '$stylist/localization/function/resolve/message';
import { checkMessageCatalog } from '$stylist/localization/function/check/message-catalog';
import { pickLocalized } from '$stylist/localization/function/resolve/localized-text';
import type { TranslationTables } from '$stylist/localization/type/object/translation-tables';
import type { MessageCatalog } from '$stylist/localization/type/object/message-catalog';

describe('portable language packs and own-property lookups', () => {
	const tables = (): TranslationTables => ({
		locale: [
			{ code: 'en', fallback: null, enabled: 1 },
			{ code: 'ru', fallback: 'en', enabled: 1 },
			{ code: 'ru-RU', fallback: 'ru', enabled: 1 },
			{ code: 'fr', fallback: 'en', enabled: 0 }
		],
		node: [
			{
				id: 'test/component/atom/a#title',
				kind: 'text',
				source: 'Title',
				plural: 0,
				removed_at: null
			},
			{
				id: 'test/component/atom/a#files',
				kind: 'text',
				source: '{"one":"{count} file","other":"{count} files"}',
				plural: 1,
				removed_at: null
			},
			{ id: 'removed', kind: 'text', source: 'Old', plural: 0, removed_at: '2026-01-01' }
		],
		translation: [
			{
				node_id: 'test/component/atom/a#title',
				locale: 'ru',
				value: 'Заголовок переводчика',
				status: 'translated'
			},
			{
				node_id: 'test/component/atom/a#files',
				locale: 'ru',
				value:
					'{"one":"{count} файл","few":"{count} файла","many":"{count} файлов","other":"{count} файла"}',
				status: 'needs-review'
			}
		]
	});

	it('loads default public messages and respects regional fallbacks and tombstones', () => {
		expect(resolveTranslationPack('ru')['theme/component/organism/theme-palette#title']).toBe(
			'Палитра темы'
		);
		const pack = resolveTranslationPack('ru-RU', tables());
		expect(pack['test/component/atom/a#title']).toBe('Заголовок переводчика');
		expect(pack['test/component/atom/a#files']).toMatchObject({ few: '{count} файла' });
		expect(pack.removed).toBeUndefined();
		expect(resolveTranslationPack('fr', tables())['test/component/atom/a#title']).toBe('Title');
	});

	it('uses source for untranslated rows and terminates cyclic fallback chains', () => {
		const input = tables();
		const changed = {
			...input,
			locale: input.locale.map((row) => ({
				...row,
				fallback: row.code === 'ru' ? 'ru-RU' : row.fallback
			})),
			translation: input.translation.map((row) => ({ ...row, status: 'untranslated' }))
		};
		expect(resolveTranslationPack('ru-RU', changed)['test/component/atom/a#title']).toBe('Title');
	});

	it('rejects malformed plural payloads instead of passing invalid messages to components', () => {
		const input = tables();
		const broken = {
			...input,
			translation: input.translation.map((row) => ({
				...row,
				value: row.node_id.endsWith('#files') ? '{"other":""}' : row.value
			}))
		};
		expect(() => resolveTranslationPack('ru', broken)).toThrow('Invalid plural message');
	});

	it('does not resolve prototype properties as locales, keys or placeholders', () => {
		const catalog: MessageCatalog = {
			id: 'test',
			role: { label: 'label' },
			text: {
				en: { label: 'Hello {constructor} {name}' },
				ru: { label: 'Привет {constructor} {name}' }
			}
		};
		const resolve = (locale: string, key: string, values?: Record<string, string | number>) =>
			resolveMessage({ catalog, key, locale, fallback: 'en', values });
		expect(resolve('constructor', 'label', { name: 'Ann' })).toBe('Hello {constructor} Ann');
		expect(resolve('ru', 'constructor')).toBe('constructor');
		expect(resolve('ru', 'toString')).toBe('toString');
		expect(pickLocalized({ en: 'Tea', ru: 'Чай' }, 'constructor')).toBe('Tea');
	});

	it('reports an empty optional plural form as a catalog gap', () => {
		expect(
			checkMessageCatalog({
				id: 'test',
				role: { count: 'status' },
				text: {
					en: { count: { one: '', other: '{count} files' } },
					ru: { count: { one: '{count} файл', other: '{count} файла' } }
				}
			})
		).toEqual(['en.count']);
	});
});
