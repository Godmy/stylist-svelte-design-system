<script lang="ts">
	import { COLOR_TOPIC } from '$stylist/color/const/record/color-topic';
	import { COLOR_TOPIC_MESSAGE } from '$stylist/color/const/record/color-topic-message';
	import type { RecipeColorTopic } from '$stylist/color/interface/recipe/color-topic';
	import { useLocale } from '$stylist/localization/function/hook/use-locale';
	import { useMessage } from '$stylist/localization/function/hook/use-message';
	import { pickLocalized } from '$stylist/localization/function/resolve/localized-text';

	let { topic, children, class: className, ...rest }: RecipeColorTopic = $props();

	const id = $props.id();
	const locale = useLocale();
	const t = useMessage(COLOR_TOPIC_MESSAGE);
	const entry = $derived(COLOR_TOPIC[topic]);
</script>

<figure aria-labelledby="{id}-title" {...rest} class={['c-color-topic', className]}>
	<div class="c-color-topic__figure">{@render children?.()}</div>
	<figcaption class="c-color-topic__caption">
		<strong id="{id}-title" class="c-color-topic__title"
			>{pickLocalized(entry.title, locale.locale, locale.fallback)}</strong
		>
		<p>{pickLocalized(entry.text, locale.locale, locale.fallback)}</p>
		<p>
			<strong>{t('note')}.</strong>
			{pickLocalized(entry.note, locale.locale, locale.fallback)}
		</p>
		<p class="c-color-topic__source">
			{t('source')}: {pickLocalized(entry.source, locale.locale, locale.fallback)}
		</p>
	</figcaption>
</figure>

<style>
	.c-color-topic {
		display: grid;
		gap: 1.25rem;
		margin: 0;
		color: var(--color-text-primary);
	}

	.c-color-topic__figure {
		overflow-x: auto;
	}

	.c-color-topic__caption {
		max-width: 42rem;
		line-height: 1.55;
	}

	.c-color-topic__caption p {
		margin: 0.5rem 0 0;
	}

	.c-color-topic__title {
		font-size: 1.125rem;
	}

	.c-color-topic__source {
		color: var(--color-text-secondary);
		font-size: 0.875rem;
	}
</style>
