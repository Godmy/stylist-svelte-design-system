import { describe, expect, it } from 'vitest';
import { checkMessageCatalog } from '$stylist/localization/function/check/message-catalog';
import type { MessageCatalog } from '$stylist/localization/type/object/message-catalog';

// Every component catalog of the workspace: `<domain>/const/record/<family>-message/index.ts`.
const catalogs = import.meta.glob<Record<string, MessageCatalog>>(
	'/modules/**/const/record/*-message/index.ts',
	{ eager: true }
);
// Component addresses `<domain>/component/<joint>/<family>`, the ids of their catalogs.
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

	it.each(Object.entries(catalogs))('%s covers en and ru and types every text', (_, module) => {
		const [catalog] = Object.values(module);
		expect(checkMessageCatalog(catalog!)).toEqual([]);
	});

	it.each(Object.entries(catalogs))('%s is identified by its component address', (path, module) => {
		const [catalog] = Object.values(module);
		const [, domain, family] = path.match(/([^/]+)\/const\/record\/([^/]+)-message\/index\.ts$/)!;
		const owners = addresses.filter((address) =>
			new RegExp(`^${domain}/component/[^/]+/${family}$`).test(address)
		);
		expect(owners).toEqual([catalog!.id]);
	});
});
