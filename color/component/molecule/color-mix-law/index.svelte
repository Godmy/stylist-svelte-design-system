<script lang="ts">
	import createColorMixLawState from '$stylist/color/component/molecule/color-mix-law/state.svelte';
	import { COLOR_MIX_LAW_MESSAGE } from '$stylist/color/const/record/color-mix-law-message';
	import type { RecipeColorMixLaw } from '$stylist/color/interface/recipe/color-mix-law';
	import { useMessage } from '$stylist/localization/function/hook/use-message';

	let { law = 1, class: className, ...rest }: RecipeColorMixLaw = $props();

	const id = $props.id();
	const t = useMessage(COLOR_MIX_LAW_MESSAGE);
	const state = createColorMixLawState(() => ({ law }));
</script>

<section aria-labelledby="{id}-title" {...rest} class={['c-color-mix-law', className]}>
	<div id="{id}-title" class="c-color-mix-law__title">
		{t(law === 1 ? 'first' : law === 2 ? 'second' : 'third')}
	</div>
	{#each state.rows as row, index (index)}
		<div class="c-color-mix-law__row">
			{#each row.chain as hex, order (order)}
				{#if order}<span class="c-color-mix-law__mark">{order % 2 ? '+' : '='}</span>{/if}
				<span
					class={[
						'c-color-mix-law__color',
						order && order % 2 === 0 && 'c-color-mix-law__color--sum'
					]}
					style:background-color={hex}
					role="img"
					aria-label={hex}
					title={hex}
				></span>
			{/each}
			{#if row.share !== undefined}
				<span class="c-color-mix-law__share"
					>{t('share', { first: row.share, second: 100 - row.share })}</span
				>
			{/if}
		</div>
	{/each}
</section>

<style>
	.c-color-mix-law {
		display: grid;
		gap: 0.625rem;
		color: var(--color-text-primary);
	}

	.c-color-mix-law__title {
		font-weight: 600;
	}

	.c-color-mix-law__row {
		display: flex;
		align-items: center;
		gap: 0.5rem;
	}

	.c-color-mix-law__color {
		width: 2.75rem;
		height: 2.75rem;
		border-radius: 50%;
	}

	.c-color-mix-law__color--sum {
		width: 4.5rem;
		border-radius: 1.375rem;
	}

	.c-color-mix-law__mark {
		font-size: 1.25rem;
	}

	.c-color-mix-law__share {
		color: var(--color-text-secondary);
		font-size: 0.875rem;
	}
</style>
