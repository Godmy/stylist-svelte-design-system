<script lang="ts">
	import ColorSign from '$stylist/color/component/atom/color-sign/index.svelte';
	import { COLOR_KEY_SCALE_MESSAGE } from '$stylist/color/const/record/color-key-scale-message';
	import { COLOR_SCALE } from '$stylist/color/const/record/color-scale';
	import { COLOR_SCALE_MESSAGE } from '$stylist/color/const/record/color-scale-message';
	import { resolveColorContrast } from '$stylist/color/function/resolve/color-contrast';
	import { resolveKeyAccidental } from '$stylist/color/function/resolve/key-accidental';
	import { resolveKeyColor } from '$stylist/color/function/resolve/key-color';
	import { resolveKeyScale } from '$stylist/color/function/resolve/key-scale';
	import { resolveStepName } from '$stylist/color/function/resolve/step-name';
	import type { RecipeColorKeyScale } from '$stylist/color/interface/recipe/color-key-scale';
	import { useMessage } from '$stylist/localization/function/hook/use-message';

	let { tonic, mode = 'major', class: className, ...rest }: RecipeColorKeyScale = $props();

	const t = useMessage(COLOR_KEY_SCALE_MESSAGE);
	const name = useMessage(COLOR_SCALE_MESSAGE);
	const scale = $derived(resolveKeyScale(tonic, mode));
	const spelling = $derived(resolveKeyAccidental(tonic, mode));
	const general = $derived(resolveKeyColor(tonic, mode));
</script>

<div {...rest} class={['c-color-key-scale', className]}>
	<div class="c-color-key-scale__title">
		<span class="c-color-key-scale__general" style:background-color={general}></span>
		<strong>{t(mode, { note: resolveStepName(tonic, spelling) })}</strong>
		<span
			>{t('color', { name: name(scale.find((step) => COLOR_SCALE[step].hex === general)!) })}</span
		>
	</div>
	<ol class="c-color-key-scale__steps">
		{#each scale as step (step)}
			<li
				style:background-color={COLOR_SCALE[step].hex}
				style:color={resolveColorContrast(COLOR_SCALE[step].hex)}
			>
				<ColorSign {step} />
				{resolveStepName(step, spelling)}
			</li>
		{/each}
	</ol>
</div>

<style>
	.c-color-key-scale {
		display: inline-grid;
		gap: 0.5rem;
		color: var(--color-text-primary);
		font-size: 0.875rem;
	}

	.c-color-key-scale__title {
		display: flex;
		align-items: center;
		gap: 0.5rem;
	}

	.c-color-key-scale__general {
		width: 1.25rem;
		height: 1.25rem;
		border-radius: 50%;
	}

	.c-color-key-scale__steps {
		display: flex;
		margin: 0;
		padding: 0;
		list-style: none;
	}

	.c-color-key-scale__steps li {
		display: grid;
		justify-items: center;
		gap: 0.25rem;
		width: 2.75rem;
		padding: 0.5rem 0;
		font-weight: 600;
	}
</style>
