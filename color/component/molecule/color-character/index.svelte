<script lang="ts">
	import createColorCharacterState from '$stylist/color/component/molecule/color-character/state.svelte';
	import { COLOR_CHARACTER_MESSAGE } from '$stylist/color/const/record/color-character-message';
	import type { RecipeColorCharacter } from '$stylist/color/interface/recipe/color-character';
	import { useLocale } from '$stylist/localization/function/hook/use-locale';
	import { useMessage } from '$stylist/localization/function/hook/use-message';
	import { pickLocalized } from '$stylist/localization/function/resolve/localized-text';

	let {
		system = 'yuryev',
		selected = $bindable(0),
		class: className,
		...rest
	}: RecipeColorCharacter = $props();

	const t = useMessage(COLOR_CHARACTER_MESSAGE);
	const locale = useLocale();
	const state = createColorCharacterState(() => ({ system, selected }));
</script>

<div {...rest} class={['c-color-character', className]}>
	<svg viewBox="-175 -115 350 230" role="group" aria-label={t('label')}>
		{#each state.places as place, index (index)}
			{@const name = place.name
				? pickLocalized(place.name, locale.locale, locale.fallback)
				: t('between')}
			<path
				d={place.path}
				fill={place.hex}
				class={[
					'c-color-character__place',
					(index === state.selected || index === state.opposite) &&
						'c-color-character__place--chosen'
				]}
				role="button"
				tabindex="0"
				aria-label={name}
				aria-pressed={index === state.selected}
				onclick={() => (selected = index)}
				onkeydown={(event) => {
					if (event.key !== 'Enter' && event.key !== ' ') return;
					event.preventDefault();
					selected = index;
				}}
			/>
			{#if place.name}
				<text x={place.x} y={place.y} text-anchor={place.anchor} aria-hidden="true">{name}</text>
			{/if}
		{/each}
		<path d="M0 -34A34 34 0 0 0 0 34Z" fill={state.places[state.selected].hex} />
		<path d="M0 -34A34 34 0 0 1 0 34Z" fill={state.places[state.opposite].hex} />
	</svg>
	<p aria-live="polite">
		{t('opposite', {
			name: pickLocalized(
				state.places[state.selected].name ?? { en: t('between') },
				locale.locale,
				locale.fallback
			),
			other: pickLocalized(
				state.places[state.opposite].name ?? { en: t('between') },
				locale.locale,
				locale.fallback
			)
		})}
	</p>
</div>

<style>
	.c-color-character {
		width: 100%;
		max-width: 28rem;
		color: var(--color-text-primary);
	}

	.c-color-character > svg {
		display: block;
	}

	.c-color-character text {
		fill: currentColor;
		font-size: 11px;
		dominant-baseline: central;
	}

	.c-color-character__place {
		cursor: pointer;
		outline: none;
	}

	.c-color-character__place--chosen {
		stroke: currentColor;
		stroke-width: 2.5;
	}

	.c-color-character__place:focus-visible {
		stroke: var(--color-border-focus, #2563eb);
		stroke-width: 4;
	}

	.c-color-character p {
		margin: 0.5rem 0 0;
		text-align: center;
	}
</style>
