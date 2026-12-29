<script lang="ts">
	import createColorVerseState from '$stylist/color/component/molecule/color-verse/state.svelte';
	import { COLOR_VERSE_MESSAGE } from '$stylist/color/const/record/color-verse-message';
	import type { RecipeColorVerse } from '$stylist/color/interface/recipe/color-verse';
	import { useMessage } from '$stylist/localization/function/hook/use-message';

	let { text, language, view = 'march', class: className, ...rest }: RecipeColorVerse = $props();

	const t = useMessage(COLOR_VERSE_MESSAGE);
	const state = createColorVerseState(() => ({ text, language }));
</script>

<div class="c-color-verse">
	<svg
		viewBox="0 0 {state.end + 90} {state.height}"
		width={state.end + 90}
		height={state.height}
		{...rest}
		class={className}
		role="img"
		aria-label={t('label', { lines: state.names((count) => t('beats', { count })) })}
	>
		{#each state.rows as line, order (order)}
			{#each line.words as word, place (place)}
				{#if view === 'wave'}
					{#each word.waves as shape (shape.start)}
						<rect
							x={shape.waveLeft}
							y={line.y + 26 - shape.height / 2}
							width={shape.waveRight - shape.waveLeft}
							height={shape.height}
							rx={Math.min((shape.waveRight - shape.waveLeft) / 2, shape.stressed ? 72 : 21)}
							ry={shape.height / 2}
							fill={shape.hex}
						/>
					{/each}
				{:else}
					{#each word.shapes as shape (shape.start)}
						<rect
							x={shape.left}
							y={line.y}
							width={shape.right - shape.left}
							height="52"
							fill={shape.hex}
						/>
					{/each}
				{/if}
				{#each word.shapes as shape (shape.start)}
					<text class="c-color-verse__label" x={shape.middle} y={line.y + 64}>{shape.label}</text>
				{/each}
			{/each}
			<text x={state.end + 10} y={line.y + 26}>{t('beats', { count: line.beats })}</text>
		{/each}
	</svg>
</div>

<style>
	.c-color-verse {
		overflow-x: auto;
	}

	.c-color-verse svg {
		display: block;
	}

	.c-color-verse text {
		fill: var(--color-text-primary);
		font-size: 13px;
		dominant-baseline: central;
	}

	.c-color-verse .c-color-verse__label {
		text-anchor: middle;
	}
</style>
