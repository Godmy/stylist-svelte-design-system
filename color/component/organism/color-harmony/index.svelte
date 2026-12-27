<script lang="ts">
	import { COLOR_HARMONY } from '$stylist/color/const/record/color-harmony';
	import { resolveColorContrast } from '$stylist/color/function/resolve/color-contrast';
	import type { RecipeColorHarmony } from '$stylist/color/interface/recipe/color-harmony';
	import { useLocale } from '$stylist/localization/function/hook/use-locale';
	import { pickLocalized } from '$stylist/localization/function/resolve/localized-text';

	let { author, class: className, ...rest }: RecipeColorHarmony = $props();

	const id = $props.id();
	const locale = useLocale();
	const entry = $derived(COLOR_HARMONY[author]);
</script>

<section aria-labelledby="{id}-title" {...rest} class={['c-color-harmony', className]}>
	<strong id="{id}-title">{pickLocalized(entry.title, locale.locale, locale.fallback)}</strong>
	<p>
		{pickLocalized(entry.text, locale.locale, locale.fallback)}
		<small>({pickLocalized(entry.source, locale.locale, locale.fallback)})</small>
	</p>
	<div class="c-color-harmony__sets">
		{#each entry.sets as set (set.title.en)}
			<div>
				<div class="c-color-harmony__title">
					{pickLocalized(set.title, locale.locale, locale.fallback)}
				</div>
				<ul class={['c-color-harmony__colors', `c-color-harmony__colors--${set.form}`]}>
					{#each set.colors as color (color.name.en)}
						<li style:background-color={color.hex} style:color={resolveColorContrast(color.hex)}>
							<span>{pickLocalized(color.name, locale.locale, locale.fallback)}</span>
						</li>
					{/each}
				</ul>
			</div>
		{/each}
	</div>
</section>

<style>
	.c-color-harmony {
		color: var(--color-text-primary);
	}

	.c-color-harmony p {
		max-width: 42rem;
		margin: 0.25rem 0 1rem;
		line-height: 1.5;
	}

	.c-color-harmony small {
		color: var(--color-text-secondary);
	}

	.c-color-harmony__sets {
		display: flex;
		flex-wrap: wrap;
		gap: 1.25rem 1.75rem;
	}

	.c-color-harmony__title {
		margin-bottom: 0.375rem;
		font-size: 0.875rem;
	}

	.c-color-harmony__colors {
		display: flex;
		gap: 0.375rem;
		margin: 0;
		padding: 0;
		list-style: none;
		font-size: 0.75rem;
	}

	.c-color-harmony__colors li {
		display: grid;
		place-items: center;
		box-sizing: border-box;
		width: 5.5rem;
		height: 4rem;
		border: 1px solid var(--color-border-primary);
	}

	.c-color-harmony__colors--pair {
		gap: 0;
	}

	.c-color-harmony__colors--nested {
		position: relative;
		width: 11rem;
		height: 6rem;
	}

	.c-color-harmony__colors--nested li:first-child {
		place-items: start center;
		width: 100%;
		height: 100%;
		padding-top: 0.25rem;
	}

	.c-color-harmony__colors--nested li:last-child {
		position: absolute;
		inset: 1.5rem 2.5rem;
		width: auto;
		height: auto;
		border: 0;
	}
</style>
