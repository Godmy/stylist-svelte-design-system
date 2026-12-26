<script lang="ts">
	import ColorHatch from '$stylist/color/component/atom/color-hatch/index.svelte';
	import ColorSign from '$stylist/color/component/atom/color-sign/index.svelte';
	import createColorScaleState from '$stylist/color/component/molecule/color-scale/state.svelte';
	import { COLOR_SCALE_MESSAGE } from '$stylist/color/const/record/color-scale-message';
	import { COLOR_SCALE_VIEW_MESSAGE } from '$stylist/color/const/record/color-scale-view-message';
	import type { RecipeColorScale } from '$stylist/color/interface/recipe/color-scale';
	import { useMessage } from '$stylist/localization/function/hook/use-message';

	let { layers, achromatic, script, class: className, ...rest }: RecipeColorScale = $props();

	const state = createColorScaleState(() => ({ layers, achromatic, script }));
	const name = useMessage(COLOR_SCALE_MESSAGE);
	const t = useMessage(COLOR_SCALE_VIEW_MESSAGE);
</script>

<ul aria-label={t('label')} {...rest} class={['c-color-scale', className]}>
	{#each state.steps as item (item.step)}
		<li class="c-color-scale__step">
			<div class="c-color-scale__key">
				<div
					class={['c-color-scale__swatch', item.short && 'c-color-scale__swatch--short']}
					style:background-color={item.hex}
					style:color={item.ink}
				>
					{#if item.chromatic && state.layers.includes('hatch')}
						<ColorHatch
							step={item.chromatic}
							decorative
							preserveAspectRatio="xMidYMid slice"
							class="c-color-scale__hatch"
						/>
					{/if}
					{#if item.chromatic && state.layers.includes('sign')}
						<ColorSign step={item.chromatic} decorative class="c-color-scale__sign" />
					{/if}
				</div>
			</div>
			<span
				class={['c-color-scale__name', !state.layers.includes('name') && 'c-color-scale__hidden']}
				>{name(item.step)}</span
			>
			{#if state.layers.includes('wavelength')}
				<span class="c-color-scale__value"
					>{item.wavelength && t('wavelength', { value: item.wavelength })}</span
				>
			{/if}
			{#if state.layers.includes('note')}
				<span class="c-color-scale__value">{item.note}</span>
			{/if}
			{#if state.layers.includes('vowel')}
				<span class="c-color-scale__value">{item.vowel}</span>
			{/if}
		</li>
	{/each}
</ul>

<style>
	.c-color-scale {
		display: grid;
		grid-auto-columns: minmax(4.5rem, 1fr);
		grid-auto-flow: column;
		gap: 0.25rem;
		margin: 0;
		padding: 0 0 0.25rem;
		overflow-x: auto;
		list-style: none;
		color: var(--color-text-primary);
	}

	.c-color-scale__step {
		display: grid;
		align-content: start;
		gap: 0.25rem;
		position: relative;
		font-size: 0.75rem;
		text-align: center;
	}

	.c-color-scale__key {
		height: 9rem;
	}

	.c-color-scale__swatch {
		display: flex;
		flex-direction: column;
		align-items: center;
		justify-content: space-between;
		box-sizing: border-box;
		height: 100%;
		padding-bottom: 0.5rem;
		border: 1px solid var(--color-border-primary);
	}

	.c-color-scale__swatch--short {
		height: 75%;
	}

	.c-color-scale__swatch :global(.c-color-scale__hatch) {
		width: 100%;
		height: 3rem;
		background: #fff;
		color: #000;
	}

	.c-color-scale__swatch :global(.c-color-scale__sign) {
		width: 2rem;
		height: 2rem;
		margin-top: auto;
	}

	.c-color-scale__name {
		min-height: 2.4em;
		line-height: 1.2;
	}

	.c-color-scale__value {
		min-height: 1.2em;
		color: var(--color-text-secondary);
		line-height: 1.2;
	}

	.c-color-scale__hidden {
		position: absolute;
		width: 1px;
		height: 1px;
		min-height: 0;
		overflow: hidden;
		clip-path: inset(50%);
		white-space: nowrap;
	}
</style>
