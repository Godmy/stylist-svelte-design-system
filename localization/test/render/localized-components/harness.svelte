<script lang="ts">
	import type { Component } from 'svelte';
	import LocaleProvider from '$stylist/localization/component/atom/locale-provider/index.svelte';
	import type { MessageValue } from '$stylist/localization/type/alias/message-value';

	// Test harness: one component inside a real LocaleProvider, so a rerender with another
	// `locale` checks what a site language switch does.
	let {
		locale,
		messages,
		component: Child,
		childProps = {}
	}: {
		locale: string;
		messages?: Record<string, MessageValue>;
		// eslint-disable-next-line @typescript-eslint/no-explicit-any -- any component under test
		component: Component<any>;
		/** Not `props`: testing-library reads `rerender({ props })` as its legacy form. */
		childProps?: Record<string, unknown>;
	} = $props();
</script>

<LocaleProvider {locale} {messages}><Child {...childProps} /></LocaleProvider>
