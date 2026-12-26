<script lang="ts">
	import { TOKEN_EYE_PART } from '$stylist/color/const/array/eye-part';
	import { COLOR_EYE_DIAGRAM_MESSAGE } from '$stylist/color/const/record/eye-diagram-message';
	import { EYE_PART_POSITION } from '$stylist/color/const/record/eye-part-position';
	import type { RecipeEyeDiagram } from '$stylist/color/interface/recipe/eye-diagram';
	import { useMessage } from '$stylist/localization/function/hook/use-message';

	let { parts = TOKEN_EYE_PART, class: className, ...rest }: RecipeEyeDiagram = $props();

	const t = useMessage(COLOR_EYE_DIAGRAM_MESSAGE);
</script>

<div {...rest} class={['c-eye-diagram', className]}>
	<svg viewBox="0 0 460 260" role="img" aria-label={t('label')}>
		<!-- Optic nerve, then the layers from outside in. -->
		<path d="M92 176L22 204L32 232L108 200Z" fill="#e8b45c" stroke="#8a5a1c" />
		<circle cx="150" cy="130" r="102" fill="#f4efe4" stroke="#9b9482" />
		<circle cx="150" cy="130" r="92" fill="#a8463c" />
		<circle cx="150" cy="130" r="83" fill="#f2a65a" />
		<circle cx="150" cy="130" r="75" fill="#fbe3dc" />
		<!-- The front opens: the cornea and the chamber behind it cover the layers. -->
		<path
			d="M224 76Q292 130 224 184Q214 130 224 76Z"
			fill="#cfe6f2"
			stroke="#5d8ba3"
			stroke-width="3"
		/>
		<path d="M224 74L231 110M224 186L231 150" stroke="#3b6b4a" stroke-width="9" />
		<ellipse cx="216" cy="130" rx="14" ry="31" fill="#fff6c4" stroke="#a89640" />
		<!-- Rays from the ends of the object cross in the lens. -->
		<path d="M420 76L76 160M420 184L76 100" stroke="#6b6b6b" stroke-dasharray="4 3" fill="none" />
		<path class="c-eye-diagram__object" d="M420 184V84M412 94L420 78L428 94" />
		<path d="M82 101V152M77 149L82 159L87 149" stroke="#231f20" stroke-width="3" fill="none" />
		{#each parts as part, index (part)}
			{@const point = EYE_PART_POSITION[part]}
			<circle cx={point.x} cy={point.y} r="9" fill="#231f20" stroke="#fff" />
			<text x={point.x} y={point.y}>{index + 1}</text>
		{/each}
	</svg>
	<ol class="c-eye-diagram__legend">
		{#each parts as part (part)}<li>{t(part)}</li>{/each}
	</ol>
</div>

<style>
	.c-eye-diagram {
		max-width: 36rem;
		color: var(--color-text-primary);
		font-size: 0.875rem;
	}

	.c-eye-diagram text {
		fill: #fff;
		font-size: 11px;
		font-weight: 600;
		text-anchor: middle;
		dominant-baseline: central;
	}

	.c-eye-diagram__object {
		fill: none;
		stroke: currentColor;
		stroke-width: 4;
	}

	.c-eye-diagram__legend {
		margin: 0.75rem 0 0;
		padding-inline-start: 1.5rem;
		columns: 10rem;
	}
</style>
