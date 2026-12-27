<script lang="ts">
	import { TOKEN_COLOR_SCALE_STEP } from '$stylist/color/const/array/color-scale-step';
	import { COLOR_COMBINATION_MESSAGE } from '$stylist/color/const/record/color-combination-message';
	import { COLOR_SCALE } from '$stylist/color/const/record/color-scale';
	import { COLOR_SCALE_MESSAGE } from '$stylist/color/const/record/color-scale-message';
	import { resolveColorCombinations } from '$stylist/color/function/resolve/color-combinations';
	import { resolveColorContrast } from '$stylist/color/function/resolve/color-contrast';
	import type { RecipeColorCombination } from '$stylist/color/interface/recipe/color-combination';
	import { useMessage } from '$stylist/localization/function/hook/use-message';

	let {
		selected = $bindable('scarlet'),
		class: className,
		...rest
	}: RecipeColorCombination = $props();

	const t = useMessage(COLOR_COMBINATION_MESSAGE);
	const name = useMessage(COLOR_SCALE_MESSAGE);
	const groups = $derived(resolveColorCombinations(selected));
</script>

<div {...rest} class={['c-color-combination', className]}>
	<div class="c-color-combination__choice" role="group" aria-label={t('choose')}>
		{#each TOKEN_COLOR_SCALE_STEP as step (step)}
			<button
				type="button"
				aria-label={name(step)}
				title={name(step)}
				aria-pressed={step === selected}
				style:background-color={COLOR_SCALE[step].hex}
				onclick={() => (selected = step)}
			></button>
		{/each}
	</div>
	<dl>
		{#each groups as group (group.rule)}
			<dt>{t(group.rule)}</dt>
			<dd>
				{#each group.colors as color, index (index)}
					<span style:background-color={color.hex} style:color={resolveColorContrast(color.hex)}
						>{group.rule === 'octave' ? index + 1 : name(color.step)}</span
					>
				{/each}
			</dd>
		{/each}
	</dl>
</div>

<style>
	.c-color-combination {
		display: grid;
		gap: 1.25rem;
		color: var(--color-text-primary);
		font-size: 0.875rem;
	}

	.c-color-combination__choice {
		display: flex;
		flex-wrap: wrap;
		gap: 0.375rem;
	}

	.c-color-combination__choice button {
		width: 2.5rem;
		height: 2.5rem;
		padding: 0;
		border: 1px solid var(--color-border-primary);
		border-radius: 50%;
		cursor: pointer;
	}

	.c-color-combination__choice button[aria-pressed='true'] {
		box-shadow: 0 0 0 3px var(--color-text-primary);
	}

	.c-color-combination__choice button:focus-visible {
		outline: 3px solid var(--color-border-focus, #2563eb);
		outline-offset: 3px;
	}

	.c-color-combination dl {
		display: grid;
		gap: 0.375rem;
		margin: 0;
	}

	.c-color-combination dd {
		display: flex;
		flex-wrap: wrap;
		margin: 0 0 0.75rem;
	}

	.c-color-combination dd span {
		display: grid;
		flex: 0 1 6.5rem;
		place-items: center;
		min-height: 3rem;
		padding: 0.25rem;
		font-size: 0.75rem;
		text-align: center;
	}
</style>
