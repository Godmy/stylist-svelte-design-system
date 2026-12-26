<script lang="ts">
	import createColorVisionModelState from '$stylist/color/component/molecule/color-vision-model/state.svelte';
	import { COLOR_VISION_MODEL_MESSAGE } from '$stylist/color/const/record/color-vision-model-message';
	import type { RecipeColorVisionModel } from '$stylist/color/interface/recipe/color-vision-model';
	import { useMessage } from '$stylist/localization/function/hook/use-message';

	let { model, class: className, ...rest }: RecipeColorVisionModel = $props();

	const id = $props.id();
	const state = createColorVisionModelState(() => ({ model }));
	const t = useMessage(COLOR_VISION_MODEL_MESSAGE);
</script>

<svg
	viewBox="0 0 450 {state.brainY + 40}"
	{...rest}
	class={['c-color-vision-model', className]}
	role="img"
	aria-label={t(state.model)}
>
	<defs>
		<marker
			id="{id}-arrow"
			orient="auto"
			viewBox="0 0 8 8"
			refX="7"
			refY="4"
			markerWidth="7"
			markerHeight="7"
		>
			<path d="M0 0L8 4L0 8Z" fill="context-stroke" />
		</marker>
	</defs>
	{#each state.links as link (link.path)}
		<path d={link.path} stroke={link.hex} stroke-width="2" />
	{/each}
	{#each state.outputs as output (output.x)}
		<path class="c-color-vision-model__output" d={output.path} marker-end="url(#{id}-arrow)" />
	{/each}
	{#if state.cones.length}
		<text x="0" y={state.coneY + 5}>{t('cones')}</text>
		{#each state.cones as cone (cone.x)}
			<path
				class="c-color-vision-model__node"
				d="M{cone.x - 10} {state.coneY - 22}h20l8 42h-36Z"
				fill={cone.hex}
			/>
		{/each}
	{/if}
	{#if state.channels.length}
		<text x="0" y={state.channelY + 5}>{t('channels')}</text>
		{#each state.channels as channel (channel.x)}
			<path d="M{channel.x - 30} {state.channelY - 20}h30v40h-30Z" fill={channel.first} />
			<path d="M{channel.x} {state.channelY - 20}h30v40h-30Z" fill={channel.second} />
			<path
				class="c-color-vision-model__node"
				d="M{channel.x - 30} {state.channelY - 20}h60v40h-60Z"
				fill="none"
			/>
		{/each}
	{/if}
	<rect
		class="c-color-vision-model__brain"
		x="150"
		y={state.brainY}
		width="280"
		height="30"
		rx="4"
	/>
	<text x="290" y={state.brainY + 20} text-anchor="middle">{t('brain')}</text>
</svg>

<style>
	.c-color-vision-model {
		display: block;
		width: 100%;
		max-width: 34rem;
		height: auto;
		color: var(--color-text-primary);
		font-size: 13px;
	}

	.c-color-vision-model text {
		fill: currentColor;
	}

	.c-color-vision-model__node,
	.c-color-vision-model__output {
		stroke: currentColor;
		stroke-width: 1.5;
	}

	.c-color-vision-model__brain {
		fill: none;
		stroke: currentColor;
		stroke-width: 1.5;
	}
</style>
