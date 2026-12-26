<script lang="ts">
	import ColorSign from '$stylist/color/component/atom/color-sign/index.svelte';
	import createColorCircleState from '$stylist/color/component/molecule/color-circle/state.svelte';
	import { COLOR_CIRCLE_MESSAGE } from '$stylist/color/const/record/color-circle-message';
	import { COLOR_SCALE_MESSAGE } from '$stylist/color/const/record/color-scale-message';
	import type { RecipeColorCircle } from '$stylist/color/interface/recipe/color-circle';
	import { useMessage } from '$stylist/localization/function/hook/use-message';

	let {
		selected = $bindable('scarlet'),
		order,
		mark = 'none',
		class: className,
		...rest
	}: RecipeColorCircle = $props();

	const state = createColorCircleState(() => ({ selected, order }));
	const name = useMessage(COLOR_SCALE_MESSAGE);
	const t = useMessage(COLOR_CIRCLE_MESSAGE);
</script>

<div {...rest} class={['c-color-circle', className]}>
	<svg viewBox="-100 -100 200 200" role="group" aria-label={t('label')}>
		{#each state.segments as segment (segment.step)}
			<path
				d={segment.path}
				fill={segment.hex}
				class="c-color-circle__segment"
				role="button"
				tabindex="0"
				aria-label={name(segment.step)}
				aria-pressed={segment.step === state.selected}
				onclick={() => (selected = segment.step)}
				onkeydown={(event) => {
					if (event.key !== 'Enter' && event.key !== ' ') return;
					event.preventDefault();
					selected = segment.step;
				}}
			/>
			{#if mark === 'sign'}
				<ColorSign
					step={segment.step}
					decorative
					x={segment.x - 9}
					y={segment.y - 9}
					width="18"
					height="18"
					color={segment.ink}
					pointer-events="none"
				/>
			{:else if mark === 'note'}
				<text
					class="c-color-circle__note"
					x={segment.x}
					y={segment.y}
					fill={segment.ink}
					aria-hidden="true">{segment.note}</text
				>
			{/if}
		{/each}
		{#each state.pair as path, index (path)}
			<!-- Above every segment, so that neighbours do not cover the outline. -->
			<path
				d={path}
				class={['c-color-circle__outline', index === 1 && 'c-color-circle__outline--complement']}
			/>
		{/each}
		<path d="M0 -44A44 44 0 0 0 0 44Z" fill={state.selectedHex} />
		<path d="M0 -44A44 44 0 0 1 0 44Z" fill={state.complementHex} />
	</svg>
	<p class="c-color-circle__pair" aria-live="polite">
		{t('pair', { color: name(state.selected), complement: name(state.complement) })}
	</p>
</div>

<style>
	.c-color-circle {
		width: 100%;
		max-width: 22rem;
		color: var(--color-text-primary);
	}

	.c-color-circle svg {
		display: block;
		overflow: visible;
	}

	.c-color-circle__segment {
		stroke: var(--color-background-primary, #fff);
		stroke-width: 1;
		cursor: pointer;
		outline: none;
	}

	.c-color-circle__outline {
		fill: none;
		stroke: currentColor;
		stroke-width: 2.5;
		pointer-events: none;
	}

	.c-color-circle__outline--complement {
		stroke-dasharray: 4 3;
	}

	.c-color-circle__segment:focus-visible {
		stroke: var(--color-border-focus, #2563eb);
		stroke-width: 4;
	}

	.c-color-circle__note {
		font-size: 11px;
		font-weight: 600;
		text-anchor: middle;
		dominant-baseline: central;
		pointer-events: none;
	}

	.c-color-circle__pair {
		margin: 0.75rem 0 0;
		font-size: 0.875rem;
		text-align: center;
	}
</style>
