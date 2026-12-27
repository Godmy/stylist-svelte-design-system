<script lang="ts">
	import { TOKEN_COLOR_CONSOLE } from '$stylist/color/const/array/color-console';
	import { TOKEN_COLOR_CONSOLE_GRAY } from '$stylist/color/const/array/color-console-gray';
	import { TOKEN_COLOR_SCALE_SIXTEEN } from '$stylist/color/const/array/color-scale-sixteen';
	import { COLOR_PALETTE_MESSAGE } from '$stylist/color/const/record/color-palette-message';
	import { resolveColorContrast } from '$stylist/color/function/resolve/color-contrast';
	import type { RecipeColorPalette } from '$stylist/color/interface/recipe/color-palette';
	import { useMessage } from '$stylist/localization/function/hook/use-message';

	let { palette = 'sixteen', class: className, ...rest }: RecipeColorPalette = $props();

	const t = useMessage(COLOR_PALETTE_MESSAGE);
</script>

<div role="group" aria-label={t(palette)} {...rest} class={['c-color-palette', className]}>
	{#if palette === 'sixteen'}
		<ul class="c-color-palette__sixteen">
			{#each TOKEN_COLOR_SCALE_SIXTEEN as hex, index (hex)}
				{@const other = TOKEN_COLOR_SCALE_SIXTEEN[(index + 8) % 16]}
				<li title="{hex} {other}">
					<span style:background-color={hex} style:color={resolveColorContrast(hex)}
						>{index + 1}</span
					>
					<span style:background-color={other}></span>
					<span class="c-color-palette__hidden"
						>{t('pair', { step: index + 1, other: ((index + 8) % 16) + 1 })}</span
					>
				</li>
			{/each}
		</ul>
	{:else}
		<ul class="c-color-palette__gray">
			{#each TOKEN_COLOR_CONSOLE_GRAY as hex, index (hex)}
				<li style:background-color={hex} title={hex} aria-label={t('gray', { step: index })}></li>
			{/each}
		</ul>
		<ul class="c-color-palette__console">
			{#each TOKEN_COLOR_CONSOLE as hex, index (hex)}
				<li
					style:background-color={hex}
					style:color={resolveColorContrast(hex)}
					title={hex}
					aria-label={t('color', { step: index + 1 })}
				>
					{index + 1}
				</li>
			{/each}
		</ul>
	{/if}
</div>

<style>
	.c-color-palette {
		display: flex;
		gap: 1rem;
		font-size: 0.75rem;
		font-weight: 600;
	}

	.c-color-palette ul {
		margin: 0;
		padding: 0;
		list-style: none;
	}

	.c-color-palette__sixteen {
		display: flex;
		flex: 1;
		flex-wrap: wrap;
		gap: 2px;
	}

	.c-color-palette__sixteen li {
		flex: 1 0 2rem;
	}

	.c-color-palette__sixteen span {
		display: grid;
		place-items: center;
		height: 1.25rem;
	}

	.c-color-palette__sixteen span:first-child {
		height: 4rem;
	}

	.c-color-palette__gray {
		display: grid;
		grid-template-rows: repeat(10, 1fr);
	}

	.c-color-palette__gray li {
		width: 3rem;
		border: 1px solid var(--color-border-primary);
	}

	.c-color-palette__console {
		display: grid;
		grid-template-columns: repeat(3, 4.5rem);
		gap: 0.375rem;
	}

	.c-color-palette__console li {
		display: grid;
		place-items: center;
		height: 2.25rem;
	}

	.c-color-palette .c-color-palette__hidden {
		position: absolute;
		width: 1px;
		height: 1px;
		overflow: hidden;
		clip-path: inset(50%);
	}
</style>
