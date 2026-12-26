<script lang="ts">
	import createSpectrumBandState from '$stylist/color/component/molecule/spectrum-band/state.svelte';
	import { COLOR_SPECTRUM_BAND_MESSAGE } from '$stylist/color/const/record/spectrum-band-message';
	import type { RecipeSpectrumBand } from '$stylist/color/interface/recipe/spectrum-band';
	import { useMessage } from '$stylist/localization/function/hook/use-message';

	let { min, max, marks, mode, class: className, ...rest }: RecipeSpectrumBand = $props();

	const state = createSpectrumBandState(() => ({ min, max, marks, mode }));
	const t = useMessage(COLOR_SPECTRUM_BAND_MESSAGE);
</script>

<div {...rest} class={['c-spectrum-band', className]}>
	<div
		class="c-spectrum-band__track"
		role="img"
		aria-label={t('label', { min: state.min, max: state.max })}
		style:background={state.gradient}
	></div>
	<div class="c-spectrum-band__axis">
		{#each state.marks as mark, index (mark.value)}
			<span
				class={['c-spectrum-band__mark', index % 2 === 1 && 'c-spectrum-band__mark--low']}
				style:left="{mark.position}%">{mark.value}</span
			>
		{/each}
	</div>
	<div class="c-spectrum-band__unit">{t('unit')}</div>
</div>

<style>
	.c-spectrum-band {
		padding-inline: 1rem;
		color: var(--color-text-secondary);
		font-size: 0.75rem;
		text-align: center;
	}

	.c-spectrum-band__track {
		height: 6rem;
		border: 1px solid var(--color-border-primary);
	}

	.c-spectrum-band__axis {
		position: relative;
		height: 2.75rem;
	}

	.c-spectrum-band__mark {
		position: absolute;
		top: 0;
		padding-top: 0.375rem;
		transform: translateX(-50%);
		line-height: 1.2;
	}

	.c-spectrum-band__mark::before {
		position: absolute;
		top: 0;
		left: 50%;
		height: 0.3rem;
		border-left: 1px solid currentColor;
		content: '';
	}

	.c-spectrum-band__mark--low {
		padding-top: 1.375rem;
	}

	.c-spectrum-band__mark--low::before {
		height: 1.25rem;
	}
</style>
