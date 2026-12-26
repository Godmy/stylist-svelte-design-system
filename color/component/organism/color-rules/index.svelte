<script lang="ts">
	import createColorRulesState from '$stylist/color/component/organism/color-rules/state.svelte';
	import type { RecipeColorRules } from '$stylist/color/interface/recipe/color-rules';
	import { useLocale } from '$stylist/localization/function/hook/use-locale';
	import { pickLocalized } from '$stylist/localization/function/resolve/localized-text';

	let { rules, class: className, ...rest }: RecipeColorRules = $props();

	const locale = useLocale();
	const state = createColorRulesState(() => ({ rules }));
</script>

<ol {...rest} class={['c-color-rules', className]}>
	{#each state.entries as rule (rule.key)}
		<li>
			<strong>{pickLocalized(rule.title, locale.locale, locale.fallback)}</strong>
			<p>
				{pickLocalized(rule.text, locale.locale, locale.fallback)}
				<small>({pickLocalized(rule.source, locale.locale, locale.fallback)})</small>
			</p>
		</li>
	{/each}
</ol>

<style>
	.c-color-rules {
		display: grid;
		grid-template-columns: repeat(auto-fit, minmax(17rem, 1fr));
		gap: 1rem 2.5rem;
		margin: 0;
		padding-inline-start: 1.5rem;
		color: var(--color-text-primary);
		font-size: 0.9375rem;
		line-height: 1.5;
	}

	.c-color-rules p {
		margin: 0.25rem 0 0;
	}

	.c-color-rules small {
		color: var(--color-text-secondary);
	}
</style>
