<script lang="ts">
	import { TOKEN_COLOR_SCALE_STEP } from '$stylist/color/const/array/color-scale-step';
	import { COLOR_KEYBOARD_MESSAGE } from '$stylist/color/const/record/color-keyboard-message';
	import { COLOR_SCALE_MESSAGE } from '$stylist/color/const/record/color-scale-message';
	import { mergeColorBlend } from '$stylist/color/function/merge/color-blend';
	import { resolveColorContrast } from '$stylist/color/function/resolve/color-contrast';
	import { resolveToneColor } from '$stylist/color/function/resolve/tone-color';
	import { resolveToneName } from '$stylist/color/function/resolve/tone-name';
	import type { RecipeColorKeyboard } from '$stylist/color/interface/recipe/color-keyboard';
	import { useMessage } from '$stylist/localization/function/hook/use-message';

	let {
		octaves = [4, 5],
		active,
		scale,
		system,
		onnote,
		class: className,
		...rest
	}: RecipeColorKeyboard = $props();

	const t = useMessage(COLOR_KEYBOARD_MESSAGE);
	const name = useMessage(COLOR_SCALE_MESSAGE);
</script>

<div role="group" aria-label={t('label')} {...rest} class={['c-color-keyboard', className]}>
	{#each octaves as octave (octave)}
		<div class="c-color-keyboard__octave">
			{#each TOKEN_COLOR_SCALE_STEP as step, index (step)}
				{@const tone = { step, octave }}
				{@const sharp = [1, 3, 6, 8, 10].includes(index)}
				{@const outside = !!scale && !scale.includes(step)}
				{@const full = resolveToneColor(tone, system)}
				{@const hex = sharp && outside ? mergeColorBlend(full, '#000000', 0.6) : full}
				<button
					type="button"
					class={[
						'c-color-keyboard__key',
						sharp && 'c-color-keyboard__key--sharp',
						outside && 'c-color-keyboard__key--outside',
						active?.some((item) => item.step === step && item.octave === octave) &&
							'c-color-keyboard__key--active'
					]}
					style:background-color={hex}
					style:color={resolveColorContrast(hex)}
					style:grid-column="{index + (index > 4 ? 2 : 1)} / span 2"
					aria-label={system?.author && system.author !== 'yuryev'
						? resolveToneName(tone)
						: `${resolveToneName(tone)}, ${name(step)}`}
					onclick={() => onnote?.(tone)}
				>
					<span aria-hidden="true">{resolveToneName(tone)}</span>
				</button>
			{/each}
		</div>
	{/each}
</div>

<style>
	.c-color-keyboard {
		display: flex;
		gap: 2px;
		overflow-x: auto;
		padding: 4px;
	}

	.c-color-keyboard__octave {
		display: grid;
		flex: 1 0 18rem;
		grid-template-columns: repeat(14, 1fr);
		grid-template-rows: 5.5rem 3.5rem;
	}

	.c-color-keyboard__key {
		display: flex;
		grid-row: 1 / span 2;
		align-items: end;
		justify-content: center;
		margin: 0 1px;
		padding: 0 0 0.5rem;
		border: 1px solid #231f20;
		border-radius: 0 0 0.375rem 0.375rem;
		font: 600 0.75rem / 1 inherit;
		font-family: inherit;
		cursor: pointer;
	}

	.c-color-keyboard__key--sharp {
		z-index: 1;
		grid-row: 1;
		margin: 0 15%;
		padding-bottom: 0.25rem;
		border-width: 2px;
		font-size: 0.625rem;
	}

	.c-color-keyboard__key--outside {
		opacity: 0.35;
	}

	.c-color-keyboard__key--sharp.c-color-keyboard__key--outside {
		opacity: 1;
	}

	.c-color-keyboard__key--active,
	.c-color-keyboard__key:active {
		transform: translateY(3px);
		box-shadow: 0 0 0 3px var(--color-text-primary);
	}

	.c-color-keyboard__key:focus-visible {
		outline: 3px solid var(--color-border-focus, #2563eb);
		outline-offset: 1px;
	}
</style>
