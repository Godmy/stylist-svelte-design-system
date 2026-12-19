import { describe, expect, it } from 'vitest';
import { resolve } from 'node:path';
import { pathToFileURL } from 'node:url';
import seed from '$stylist/localization/data/json/translation-seed/index.json';
import type { MessageCatalog } from '$stylist/localization/type/object/message-catalog';

// The seed of the translation database must hold every text of the public modules with its
// current English source and role; `yarn locale:seed` brings it up to date. Private modules stay
// out of it: the seed is published with design-system and the npm package.
const registry = import.meta.glob<Record<string, { path: string; private?: boolean }>>(
	'/modules.json',
	{ eager: true, import: 'default' }
);
const hidden = Object.values(registry['/modules.json'] ?? {})
	.filter((module) => module.private)
	.map((module) => `/${module.path}/`);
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
			.filter(
				([path, source]) =>
					!hidden.some((prefix) => path.startsWith(prefix)) && isMessageCatalogSource(source)
			)
			.map(async ([path]) => [path, await loaders[path]!()] as const)
	)
);
const nodes = new Map(seed.tables.node.map((node) => [node.id, node]));

describe('translation seed', () => {
	it('holds no text of a private module', () => {
		expect(Object.keys(catalogs).length).toBeGreaterThan(0);
		const files = seed.tables.node.map((node) => `/${node.file}`);
		expect(files.filter((file) => hidden.some((prefix) => file.startsWith(prefix)))).toEqual([]);
	});

	it('describes its tables', () => {
		expect(seed.format).toBe('stylist-translation-seed');
		expect(Object.keys(seed.schema)).toEqual(['locale', 'node', 'translation']);
	});

	it.each(Object.entries(catalogs))('%s is in the seed (run yarn locale:seed)', (_, module) => {
		const [catalog] = Object.values(module);
		expect(nodes.get(catalog!.id)).toMatchObject({ kind: 'component', removed_at: null });
		for (const [key, value] of Object.entries(catalog!.text.en)) {
			expect(nodes.get(`${catalog!.id}#${key}`), key).toMatchObject({
				parent_id: catalog!.id,
				role: catalog!.role[key],
				source: typeof value === 'string' ? value : JSON.stringify(value),
				removed_at: null
			});
		}
	});
});
