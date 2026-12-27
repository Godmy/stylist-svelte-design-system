<script lang="ts">
	import createColorDiscState from '$stylist/color/component/molecule/color-disc/state.svelte';
	import { COLOR_DISC_MESSAGE } from '$stylist/color/const/record/color-disc-message';
	import type { RecipeColorDisc } from '$stylist/color/interface/recipe/color-disc';
	import { useMessage } from '$stylist/localization/function/hook/use-message';

	let {
		colors,
		shares,
		spinning = $bindable(false),
		class: className,
		...rest
	}: RecipeColorDisc = $props();

	const t = useMessage(COLOR_DISC_MESSAGE);
	const state = createColorDiscState(() => ({ colors, shares }));
</script>

<div {...rest} class={['c-color-disc', className]}>
	<div
		class={['c-color-disc__face', spinning && 'c-color-disc__face--spinning']}
		role="img"
		aria-label={t('label', { count: colors.length, result: state.result })}
	>
		<div class="c-color-disc__sectors" style:background={state.gradient}></div>
		<div class="c-color-disc__mixture" style:background-color={state.result}></div>
	</div>
	<button type="button" aria-pressed={spinning} onclick={() => (spinning = !spinning)}
		>{spinning ? t('stop') : t('spin')}</button
	>
</div>

<style>
	.c-color-disc {
		display: inline-grid;
		justify-items: center;
		gap: 0.75rem;
	}

	.c-color-disc__face {
		position: relative;
		overflow: hidden;
		width: 10rem;
		height: 10rem;
		border: 1px solid var(--color-border-primary);
		border-radius: 50%;
	}

	.c-color-disc__sectors,
	.c-color-disc__mixture {
		position: absolute;
		inset: 0;
		border-radius: 50%;
	}

	/* A real spin would flicker on a screen: the sectors turn once and melt into the mixture. */
	.c-color-disc__sectors {
		transition: transform 1.2s ease-in;
	}

	.c-color-disc__mixture {
		opacity: 0;
		transition: opacity 1.2s ease-in;
	}

	.c-color-disc__face--spinning .c-color-disc__sectors {
		transform: rotate(1turn);
	}

	.c-color-disc__face--spinning .c-color-disc__mixture {
		opacity: 1;
	}

	@media (prefers-reduced-motion: reduce) {
		.c-color-disc__sectors {
			transition: none;
		}
	}

	.c-color-disc button {
		padding: 0.375rem 0.75rem;
		border: 1px solid var(--color-border-primary);
		border-radius: 0.375rem;
		background: var(--color-background-primary, transparent);
		color: var(--color-text-primary);
		font: inherit;
		cursor: pointer;
	}
</style>
