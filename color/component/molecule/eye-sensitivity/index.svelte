<script lang="ts">
	import createEyeSensitivityState from '$stylist/color/component/molecule/eye-sensitivity/state.svelte';
	import { COLOR_EYE_SENSITIVITY_MESSAGE } from '$stylist/color/const/record/eye-sensitivity-message';
	import { transformWavelengthToHex } from '$stylist/color/function/transform/wavelength-to-hex';
	import type { RecipeEyeSensitivity } from '$stylist/color/interface/recipe/eye-sensitivity';
	import { useMessage } from '$stylist/localization/function/hook/use-message';

	let { vision, class: className, ...rest }: RecipeEyeSensitivity = $props();

	const id = $props.id();
	const state = createEyeSensitivityState(() => ({ vision }));
	const t = useMessage(COLOR_EYE_SENSITIVITY_MESSAGE);
</script>

<div {...rest} class={['c-eye-sensitivity', className]}>
	<svg viewBox="0 0 520 250" role="img" aria-label={t('label')}>
		<defs>
			<linearGradient id="{id}-spectrum">
				{#each { length: 33 }, index (index)}
					<stop offset={index / 32} stop-color={transformWavelengthToHex(380 + index * 10)} />
				{/each}
			</linearGradient>
		</defs>
		<path class="c-eye-sensitivity__axis" d="M20 10V195H500" />
		<rect x="20" y="196" width="480" height="16" fill="url(#{id}-spectrum)" />
		{#each state.ticks as tick (tick.value)}
			<text class="c-eye-sensitivity__tick" x={tick.x} y="226">{tick.value}</text>
		{/each}
		<text class="c-eye-sensitivity__tick" x="260" y="244">{t('unit')}</text>
		{#each state.curves as curve (curve.kind)}
			<path
				class={['c-eye-sensitivity__curve', `c-eye-sensitivity__curve--${curve.kind}`]}
				d={curve.path}
			/>
		{/each}
	</svg>
	<ul class="c-eye-sensitivity__legend">
		{#each state.curves as curve (curve.kind)}
			<li>
				<svg width="32" height="4" aria-hidden="true"
					><path
						class={['c-eye-sensitivity__curve', `c-eye-sensitivity__curve--${curve.kind}`]}
						d="M0 2H32"
					/></svg
				>{t(curve.kind)}
			</li>
		{/each}
	</ul>
</div>

<style>
	.c-eye-sensitivity {
		max-width: 40rem;
		color: var(--color-text-primary);
		font-size: 0.875rem;
	}

	.c-eye-sensitivity__axis {
		fill: none;
		stroke: var(--color-border-primary);
	}

	.c-eye-sensitivity__tick {
		fill: var(--color-text-secondary);
		font-size: 12px;
		text-anchor: middle;
	}

	.c-eye-sensitivity__curve {
		fill: none;
		stroke: currentColor;
		stroke-width: 2.5;
	}

	.c-eye-sensitivity__curve--scotopic {
		stroke-dasharray: 7 5;
	}

	.c-eye-sensitivity__legend {
		display: flex;
		flex-wrap: wrap;
		gap: 0.25rem 1.5rem;
		margin: 0.5rem 0 0;
		padding: 0;
		list-style: none;
	}

	.c-eye-sensitivity__legend li {
		display: flex;
		align-items: center;
		gap: 0.5rem;
	}
</style>
