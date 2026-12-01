import { describe, expect, it } from 'vitest';
import { parse } from 'svelte/compiler';
import { HTML_LAYER_ORDER } from '$stylist/html/const/array/html-layer-order';

// Localization components sit over the html skin: the canonical layer order, zero-specificity
// selectors, no base typography of their own and logical properties, so the skin, the theme,
// consumer classes and right-to-left languages win.
const sources = import.meta.glob<string>('../../../component/*/*/index.svelte', {
	eager: true,
	query: '?raw',
	import: 'default'
});

const entries = Object.entries(sources)
	.map(([path, source]) => ({
		family: path.replace('../../../component/', '').replace('/index.svelte', ''),
		source,
		css: source.includes('<style>')
			? source.slice(source.indexOf('<style>'), source.indexOf('</style>'))
			: null
	}))
	.filter((entry): entry is { family: string; source: string; css: string } => entry.css !== null);

/** Complete selectors from the Svelte compiler's CSS AST: multiline :where() stays whole,
 * Svelte's `:global { }` block is a wrapper, not a selector, and keyframe steps are not rules. */
function selectors(source: string): string[] {
	type CssNode = {
		type: string;
		name?: string;
		prelude?: unknown;
		block?: { children: CssNode[] };
	};
	const result: string[] = [];
	const walk = (nodes: CssNode[] = []) => {
		for (const node of nodes) {
			if (node.type === 'Atrule') {
				if (!node.name?.endsWith('keyframes')) walk(node.block?.children);
				continue;
			}
			if (node.type !== 'Rule') continue;
			const list = (node.prelude as { children: { start: number; end: number }[] }).children.map(
				(selector) => source.slice(selector.start, selector.end)
			);
			if (list.join() !== ':global') result.push(...list);
			walk(node.block?.children);
		}
	};
	walk((parse(source, { modern: true }).css?.children ?? []) as CssNode[]);
	return result;
}

describe('localization style layer', () => {
	it('covers the styled localization components', () => {
		expect(entries.map(({ family }) => family)).toEqual(
			expect.arrayContaining([
				'atom/country-flag',
				'molecule/locale-preview',
				'organism/language-selector',
				'organism/locale-switcher',
				'organism/translation-editor'
			])
		);
	});

	it.each(entries)(
		'$family orders the layers and keeps rules in @layer localization',
		({ css }) => {
			expect(css).toContain(`@layer ${HTML_LAYER_ORDER.join(', ')};`);
			expect(css).toContain('@layer localization {');
		}
	);

	it.each(entries)('$family uses zero-specificity selectors', ({ source }) => {
		const list = selectors(source);
		expect(list.length).toBeGreaterThan(0);
		for (const selector of list) expect(selector).toMatch(/^:where\(/);
	});

	it.each(entries)('$family leaves the font family and body line height to the skin', ({ css }) => {
		expect(css).not.toMatch(/font-family\s*:/);
		expect(css).not.toMatch(/line-height:\s*var\(--line-height-(normal|relaxed)/);
	});

	it.each(entries)('$family uses logical properties for right-to-left languages', ({ css }) => {
		expect(css).not.toMatch(/\b(margin|padding|border)-(left|right)\b/);
		expect(css).not.toMatch(/^\s*(left|right)\s*:/m);
		expect(css).not.toMatch(/text-align:\s*(left|right)/);
	});
});
