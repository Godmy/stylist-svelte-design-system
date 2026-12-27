<script lang="ts">
	import createColorTextState from '$stylist/color/component/molecule/color-text/state.svelte';
	import type { RecipeColorText } from '$stylist/color/interface/recipe/color-text';

	let {
		text,
		mode = 'vowels',
		author,
		language,
		active,
		class: className,
		...rest
	}: RecipeColorText = $props();

	const state = createColorTextState(() => ({ text, author, language }));
</script>

<!-- No spaces between the pieces: the markup must read exactly as the text. -->
<!-- prettier-ignore -->
<p {...rest} class={['c-color-text', className]}
	>{#each state.pieces as piece, index (index)}{#if !piece.hex}{piece.before}{:else if mode === 'syllables'}<span
				class={['c-color-text__mark', piece.order === active && 'c-color-text__mark--active']}
				style:background-color={piece.hex}
				style:color={piece.ink}>{piece.before}{piece.vowel}{piece.after}</span
			>{:else}{piece.before}<span
				class={['c-color-text__mark', piece.order === active && 'c-color-text__mark--active']}
				style:background-color={piece.hex}
				style:color={piece.ink}>{piece.vowel}</span
			>{piece.after}{/if}{/each}</p
>

<style>
	.c-color-text {
		margin: 0;
		color: var(--color-text-primary);
		font-size: 1.25rem;
		line-height: 1.8;
		white-space: pre-wrap;
	}

	.c-color-text__mark {
		padding: 0.1em 0.15em;
		border-radius: 0.3em;
	}

	.c-color-text__mark--active {
		box-shadow: 0 0 0 3px var(--color-text-primary);
	}
</style>
