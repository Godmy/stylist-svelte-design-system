<script lang="ts">
	import { COLOR_IMPRESSION_MESSAGE } from '$stylist/color/const/record/color-impression-message';
	import type { RecipeColorImpression } from '$stylist/color/interface/recipe/color-impression';
	import { useMessage } from '$stylist/localization/function/hook/use-message';

	let { quality = 'temperature', class: className, ...rest }: RecipeColorImpression = $props();

	const id = $props.id();
	const t = useMessage(COLOR_IMPRESSION_MESSAGE);
</script>

<svg
	viewBox="0 0 320 220"
	{...rest}
	class={['c-color-impression', className]}
	role="img"
	aria-label={t(quality)}
>
	{#if quality === 'temperature'}
		<clipPath id="{id}-circle"><circle cx="160" cy="110" r="96" /></clipPath>
		<g clip-path="url(#{id}-circle)">
			<rect x="60" y="10" width="200" height="34" fill="#ffc316" />
			{#each [['#d2af3e', '#b9c5cd', '#ec8a2f'], ['#8db03e', '#95a3b2', '#eb2f25'], ['#2ea248', '#828c93', '#dc2f73'], ['#2a94a2', '#6e7279', '#814d9f'], ['#1f79bb', '#404449', '#5f5ba8']] as [cold, gray, warm], index (index)}
				<rect x="60" y={46 + index * 26} width="84" height="24" fill={cold} />
				<rect x="146" y={46 + index * 26} width="28" height="24" fill={gray} />
				<rect x="176" y={46 + index * 26} width="84" height="24" fill={warm} />
			{/each}
			<rect x="60" y="176" width="200" height="34" fill="#405dab" />
		</g>
		<text x="56" y="110" text-anchor="end">{t('cold')}</text>
		<text x="264" y="110">{t('warm')}</text>
	{:else if quality === 'distance'}
		<path d="M160 8L230 212H90Z" fill="#6d6e71" />
		<rect x="156" y="26" width="26" height="16" fill="#2f73b9" />
		<rect x="178" y="54" width="42" height="26" fill="#6f61ab" />
		<rect x="98" y="66" width="52" height="34" fill="#149c51" />
		<rect x="146" y="106" width="88" height="54" fill="#d12027" />
		<rect x="66" y="134" width="124" height="72" fill="#f5e54a" />
		<text x="244" y="36">{t('far')}</text>
		<text x="244" y="176">{t('near')}</text>
	{:else}
		<path
			d="M160 20V52M70 66L250 38M70 66L40 176M70 66L100 176M250 38L220 134M250 38L280 134"
			fill="none"
			stroke="currentColor"
			stroke-width="2.5"
		/>
		<path d="M30 176H110A44 22 0 0 1 30 176ZM210 134H290A44 22 0 0 1 210 134Z" fill="#6b4a2f" />
		<path d="M48 176V130L58 118V106H82V118L92 130V176Z" fill="#433091" />
		<path d="M58 176V152L64 146V140H76V146L82 152V176Z" fill="#852a86" />
		<path d="M228 134V88L238 76V64H262V76L272 88V134Z" fill="#e5e46b" />
		<path d="M238 134V110L244 104V98H256V104L262 110V134Z" fill="#6acdf4" />
		<text x="70" y="212" text-anchor="middle">{t('heavy')}</text>
		<text x="250" y="170" text-anchor="middle">{t('light')}</text>
	{/if}
</svg>

<style>
	.c-color-impression {
		display: block;
		width: 100%;
		max-width: 24rem;
		color: var(--color-text-primary);
	}

	.c-color-impression text {
		fill: currentColor;
		font-size: 12px;
		dominant-baseline: central;
	}
</style>
