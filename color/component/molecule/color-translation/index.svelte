<script lang="ts">
	import ColorText from '$stylist/color/component/molecule/color-text/index.svelte';
	import { transformTranslationToLines } from '$stylist/color/function/transform/translation-to-lines';
	import type { RecipeColorTranslation } from '$stylist/color/interface/recipe/color-translation';

	let { original, translation, class: className, ...rest }: RecipeColorTranslation = $props();

	const lines = $derived(transformTranslationToLines(original, translation));
</script>

<div {...rest} class={['c-color-translation', className]}>
	{#each lines as line, index (index)}
		<ColorText text={line.original} mode="syllables" />
		<p class="c-color-translation__line">
			<span class="c-color-translation__blocks" aria-hidden="true">
				{#each line.blocks as block, order (order)}
					<span
						class={[
							'c-color-translation__block',
							block.stressed && 'c-color-translation__block--high'
						]}
						style:flex-grow={block.beats}
						style:background-color={block.hex}
					></span>
				{/each}
			</span>
			<span class="c-color-translation__text">{line.text}</span>
		</p>
	{/each}
</div>

<style>
	.c-color-translation {
		display: grid;
		grid-template-columns: repeat(auto-fit, minmax(16rem, 1fr));
		align-items: center;
		gap: 0.5rem 2rem;
		color: var(--color-text-primary);
	}

	.c-color-translation__line {
		position: relative;
		justify-self: start;
		margin: 0;
		padding: 0.75rem;
		font-size: 1.25rem;
	}

	.c-color-translation__blocks {
		display: flex;
		position: absolute;
		inset: 0;
		align-items: center;
	}

	.c-color-translation__block {
		flex-basis: 0;
		height: 80%;
		border-radius: 0.5rem;
	}

	/* Stressed vowels are taller, as in the frame. */
	.c-color-translation__block--high {
		height: 100%;
	}

	/* White text with a dark outline is readable on any of the twelve colours. */
	.c-color-translation__text {
		position: relative;
		color: #ffffff;
		font-weight: 700;
		text-shadow:
			0 0 2px #000000,
			0 0 3px #000000,
			0 0 4px #000000;
	}
</style>
