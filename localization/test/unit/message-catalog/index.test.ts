import { describe, expect, it } from 'vitest';
import { resolve } from 'node:path';
import { pathToFileURL } from 'node:url';
import { checkMessageCatalog } from '$stylist/localization/function/check/message-catalog';
import type { MessageCatalog } from '$stylist/localization/type/object/message-catalog';

// Catalog identity comes from its contract, independently of the record's family name.
const { isMessageCatalogSource }: { isMessageCatalogSource: (source: string) => boolean } =
	await import(/* @vite-ignore */ pathToFileURL(resolve('scripts/locale-catalog.mjs')).href);
const sources = import.meta.glob<string>('/modules/**/const/record/*/index.ts', {
	eager: true,
	query: '?raw',
	import: 'default'
});
const loaders = import.meta.glob<Record<string, MessageCatalog>>(
	'/modules/**/const/record/*/index.ts'
);
const catalogs = Object.fromEntries(
	await Promise.all(
		Object.entries(sources)
			.filter(([, source]) => isMessageCatalogSource(source))
			.map(async ([path]) => [path, await loaders[path]!()] as const)
	)
);
// Component-owned catalogs use a component address; shared catalogs use their own record address.
const addresses = Object.keys(import.meta.glob('/modules/**/component/*/*/index.svelte')).map(
	(path) => path.match(/([^/]+\/component\/[^/]+\/[^/]+)\/index\.svelte$/)![1]!
);

describe('message catalogs', () => {
	it('checkMessageCatalog reports gaps, plural forms, unknown placeholders and roles', () => {
		expect(
			checkMessageCatalog({
				id: 'test',
				role: { a: 'label', b: 'status', c: 'nope' as never },
				text: {
					en: { a: 'A {name}', b: { one: 'b', other: 'bs' }, c: 'C' },
					ru: { a: 'А {other}', b: { one: 'б' } as never, c: '' },
					ka: { a: 'ა' }
				}
			})
		).toEqual(['role.c', 'ru.a', 'ru.b', 'ru.c']);
		expect(
			checkMessageCatalog({ id: 'test', role: { a: 'label' }, text: { en: { a: 'A' } } })
		).toEqual(['ru.a']);
	});

	it('finds the catalogs', () => {
		expect(Object.keys(catalogs).length).toBeGreaterThan(0);
	});

	it('assigns a unique id to every catalog', () => {
		const ids = Object.values(catalogs).map((module) => Object.values(module)[0]!.id);
		expect(new Set(ids).size).toBe(ids.length);
	});

	it.each(Object.entries(catalogs))('%s covers en and ru and types every text', (_, module) => {
		const [catalog] = Object.values(module);
		expect(checkMessageCatalog(catalog!)).toEqual([]);
	});

	it.each(Object.entries(catalogs))(
		'%s identifies its component or its own shared record',
		(path, module) => {
			const [catalog] = Object.values(module);
			const [, domain, record] = path.match(/([^/]+)\/(const\/record\/[^/]+)\/index\.ts$/)!;
			const owners = addresses.filter((address) => address.startsWith(`${domain}/component/`));
			expect([...owners, `${domain}/${record}`]).toContain(catalog!.id);
		}
	);
});
