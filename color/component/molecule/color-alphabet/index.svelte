<script lang="ts">
	import createColorAlphabetState from '$stylist/color/component/molecule/color-alphabet/state.svelte';
	import { COLOR_ALPHABET_MESSAGE } from '$stylist/color/const/record/color-alphabet-message';
	import { COLOR_SCALE } from '$stylist/color/const/record/color-scale';
	import { COLOR_SCALE_MESSAGE } from '$stylist/color/const/record/color-scale-message';
	import { resolveColorContrast } from '$stylist/color/function/resolve/color-contrast';
	import type { RecipeColorAlphabet } from '$stylist/color/interface/recipe/color-alphabet';
	import { useMessage } from '$stylist/localization/function/hook/use-message';

	let { script = 'cyrillic', onvowel, class: className, ...rest }: RecipeColorAlphabet = $props();

	const t = useMessage(COLOR_ALPHABET_MESSAGE);
	const name = useMessage(COLOR_SCALE_MESSAGE);
	const state = createColorAlphabetState(() => ({ script }));
</script>

<div {...rest} class={['c-color-alphabet', className]}>
	{#each state.rows as row (row.kind)}
		<div class="c-color-alphabet__title">{t(row.kind)}</div>
		<ul class="c-color-alphabet__row">
			{#each row.cells as { step, letter } (step)}
				{@const entry = COLOR_SCALE[step]}
				<li style:visibility={letter ? undefined : 'hidden'}>
					<svelte:element
						this={onvowel ? 'button' : 'span'}
						type={onvowel ? 'button' : undefined}
						role={onvowel ? undefined : 'img'}
						class="c-color-alphabet__vowel"
						style:background-color={entry.hex}
						style:color={resolveColorContrast(entry.hex)}
						aria-label="{letter}: {name(step)}, {entry.note}"
						onclick={onvowel && (() => onvowel({ step, octave: 4 }))}
					>
						<span class="c-color-alphabet__letter">{letter}</span>
						<span>{entry.note}</span>
					</svelte:element>
				</li>
			{/each}
		</ul>
	{/each}
</div>

<style>
	.c-color-alphabet {
		display: grid;
		grid-template-columns: auto 1fr;
		align-items: center;
		gap: 0.5rem 1rem;
		color: var(--color-text-primary);
		font-size: 0.875rem;
	}

	.c-color-alphabet__row {
		display: flex;
		flex-wrap: wrap;
		gap: 0.5rem;
		margin: 0;
		padding: 0;
		list-style: none;
	}

	.c-color-alphabet__vowel {
		display: grid;
		place-content: center;
		justify-items: center;
		width: 3.5rem;
		height: 3.5rem;
		padding: 0;
		border: 0;
		border-radius: 50%;
		font: inherit;
		font-size: 0.75rem;
		line-height: 1.1;
	}

	button.c-color-alphabet__vowel {
		cursor: pointer;
	}

	.c-color-alphabet__vowel:focus-visible {
		outline: 3px solid var(--color-border-focus, #2563eb);
		outline-offset: 2px;
	}

	.c-color-alphabet__letter {
		font-size: 1.375rem;
		font-weight: 700;
	}
</style>
