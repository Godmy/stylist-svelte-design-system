import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import { cleanup, fireEvent, render } from '@testing-library/svelte';
import Harness from '$stylist/localization/test/render/localized-components/harness.svelte';
import Palette from '$stylist/theme/component/organism/theme-palette/index.svelte';
import Settings from '$stylist/theme/component/organism/theme-settings/index.svelte';
import Switcher from '$stylist/theme/component/molecule/theme-switcher/index.svelte';
import Toggle from '$stylist/theme/component/atom/theme-mode-toggle/index.svelte';
import NavBar from '$stylist/layout/component/molecule/nav-bar/index.svelte';
import Drawer from '$stylist/layout/component/organism/site-navigation-drawer/index.svelte';
import Hero from '$stylist/layout/component/organism/hero-banner/index.svelte';
import Shorts from '$stylist/svg/component/molecule/svg-shorts/index.svelte';
import { ManagerThemeSettings } from '$stylist/theme/class/manager/theme-settings';
import { ManagerThemeModeToggle } from '$stylist/theme/class/manager/theme-mode-toggle';
import seed from '$stylist/localization/data/json/translation-seed/index.json';
import { resolveTranslationPack } from '$stylist/localization/function/resolve/translation-pack';

beforeEach(() => {
	vi.stubGlobal(
		'ResizeObserver',
		class {
			observe() {}
			unobserve() {}
			disconnect() {}
		}
	);
});
afterEach(() => {
	cleanup();
	localStorage.clear();
	vi.unstubAllGlobals();
});

describe('design-system interface localization', () => {
	it('applies a translator seed edit to the interface without changing component code', async () => {
		const tables = structuredClone(seed.tables);
		const row = tables.translation.find(
			(item) =>
				item.node_id === 'theme/component/organism/theme-palette#title' && item.locale === 'ru'
		)!;
		row.value = 'Палитра проекта';
		row.updated_by = 'translator';
		const view = render(Harness, {
			props: {
				locale: 'ru',
				messages: resolveTranslationPack('ru', tables),
				component: Palette,
				childProps: { colors: [] }
			}
		});
		expect(view.container.textContent).toContain('Палитра проекта');
		await view.rerender({ locale: 'en', messages: resolveTranslationPack('en') });
		expect(view.container.textContent).toContain('Theme Palette');
	});
	it('translates palette headings, plural counts and preserves supplied content', async () => {
		const colors = [{ name: 'Client color', value: '#ffffff' }];
		const view = render(Harness, {
			props: { locale: 'en', component: Palette, childProps: { colors } }
		});
		expect(view.container.textContent).toContain('1 color');
		await view.rerender({ locale: 'ru' });
		expect(view.container.textContent).toContain('1 цвет');
		expect(view.container.textContent).toContain('Палитра темы');
		expect(view.container.textContent).toContain('Client color');
	});

	it('translates theme labels while callbacks and stored mode values remain stable', async () => {
		const onThemeModeChange = vi.fn();
		const view = render(Harness, {
			props: {
				locale: 'ru',
				component: Toggle,
				childProps: { themeMode: 'light', onThemeModeChange, showLabels: true }
			}
		});
		expect(view.getByRole('button').getAttribute('aria-label')).toContain('Светлый');
		await fireEvent.click(view.getByRole('button'));
		expect(onThemeModeChange).toHaveBeenCalledWith('dark');
		await view.rerender({ locale: 'en' });
		expect(view.getByRole('button').getAttribute('aria-label')).toContain('Dark');
		expect(ManagerThemeModeToggle.getLabel('dark', 'ru')).toBe('Тёмный');
	});

	it('translates built-in schemes and settings defaults', async () => {
		const view = render(Harness, {
			props: { locale: 'en', component: Switcher, childProps: { showLabels: true } }
		});
		expect(view.container.textContent).toContain('Ocean');
		await view.rerender({ locale: 'ru' });
		expect(view.container.textContent).toContain('Океан');
		expect(view.container.textContent).toContain('Холодная синяя палитра');
		expect(ManagerThemeSettings.createContract({}, 'ru').schemeSection.title).toBe(
			'Палитра интерфейса'
		);
	});

	it('updates the settings interface on locale changes', async () => {
		const view = render(Harness, { props: { locale: 'en', component: Settings } });
		expect(view.container.textContent).toContain('Appearance Settings');
		await view.rerender({ locale: 'ru' });
		expect(view.container.textContent).toContain('Настройки оформления');
		expect(view.container.textContent).toContain('Палитра интерфейса');
	});

	it('localizes navigation accessible names and preserves explicit labels', async () => {
		const onMenuOpen = vi.fn();
		const view = render(Harness, {
			props: {
				locale: 'en',
				component: NavBar,
				childProps: {
					ariaLabel: 'Client navigation',
					links: [{ href: '/', label: 'Client link' }],
					themeToggle: false,
					onMenuOpen
				}
			}
		});
		await view.rerender({ locale: 'ru' });
		await fireEvent.click(view.getByRole('button', { name: 'Открыть меню навигации' }));
		expect(onMenuOpen).toHaveBeenCalledOnce();
		expect(view.getByRole('link', { name: 'Client link' })).toBeTruthy();
		await view.rerender({
			locale: 'ru',
			childProps: {
				ariaLabel: 'Client navigation',
				links: [],
				open: true,
				closeLabel: 'Client close'
			},
			component: Drawer
		});
		expect(view.getAllByRole('button', { name: 'Client close' })).toHaveLength(2);
	});

	it('localizes the banner and SVG playback controls', async () => {
		const view = render(Harness, {
			props: {
				locale: 'ru',
				component: Hero,
				childProps: {
					image: { src: '/image.png', alt: 'Client image', width: 100, height: 100 },
					nextHref: '/next'
				}
			}
		});
		expect(view.getByRole('link', { name: /Продолжить/ })).toBeTruthy();
		await view.rerender({
			locale: 'ru',
			component: Shorts,
			childProps: {
				svg: '<svg xmlns="http://www.w3.org/2000/svg"></svg>',
				tracks: [],
				duration: 1000,
				autoplay: false,
				startWhenVisible: false
			}
		});
		expect(view.getByRole('button', { name: 'Воспроизвести' })).toBeTruthy();
		expect(view.getByRole('slider', { name: 'Позиция' })).toBeTruthy();
	});
});
