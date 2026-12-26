import { afterEach, describe, expect, it } from 'vitest';
import { cleanup, render, screen } from '@testing-library/svelte';
import ColorVisionModel from '$stylist/color/component/molecule/color-vision-model/index.svelte';
import ElectromagneticScale from '$stylist/color/component/molecule/electromagnetic-scale/index.svelte';
import EyeDiagram from '$stylist/color/component/molecule/eye-diagram/index.svelte';
import EyeSensitivity from '$stylist/color/component/molecule/eye-sensitivity/index.svelte';
import PrismDispersion from '$stylist/color/component/molecule/prism-dispersion/index.svelte';
import ColorTopicStory from '$stylist/color/component/organism/color-topic/index.story.svelte';
import { TOKEN_COLOR_TOPIC } from '$stylist/color/const/array/color-topic';
import { COLOR_TOPIC } from '$stylist/color/const/record/color-topic';
import { ManagerLocaleContext } from '$stylist/localization/class/manager/locale-context';
import { LOCALIZATION_LOCALE_CONTEXT } from '$stylist/localization/const/value/locale-context';

afterEach(cleanup);

const ru = () =>
	new Map([[LOCALIZATION_LOCALE_CONTEXT, { ...ManagerLocaleContext.DEFAULT, locale: 'ru' }]]);

describe('light and vision components', () => {
	it('draws the prism spectrum and clamps the spread', () => {
		const view = render(PrismDispersion, { props: { spread: 100 }, context: ru() });
		expect(screen.getByRole('img').getAttribute('aria-label')).toContain('Призма разлагает');
		expect(view.container.innerHTML).not.toContain('NaN');
		expect(view.container.querySelectorAll('path').length).toBeGreaterThan(30);
	});

	it('lists only the chosen ranges', () => {
		render(ElectromagneticScale, { props: { bands: ['visible', 'infrared'] }, context: ru() });
		expect(screen.getByText('Видимый свет')).toBeTruthy();
		expect(screen.queryByText('Радиоволны')).toBeNull();
	});

	it('draws one or both sensitivity curves', async () => {
		const view = render(EyeSensitivity);
		expect(screen.getAllByRole('listitem')).toHaveLength(2);
		await view.rerender({ vision: 'scotopic' });
		expect(screen.getAllByRole('listitem')).toHaveLength(1);
		expect(screen.getByText(/507/)).toBeTruthy();
	});

	it('switches the theory of colour vision', async () => {
		const view = render(ColorVisionModel, { props: { model: 'trichromatic' } });
		expect(screen.getByText('Cones')).toBeTruthy();
		expect(screen.queryByText('Opponent channels')).toBeNull();
		await view.rerender({ model: 'opponent' });
		expect(screen.queryByText('Cones')).toBeNull();
		await view.rerender({ model: 'staged' });
		expect(screen.getByText('Cones')).toBeTruthy();
		expect(screen.getByText('Opponent channels')).toBeTruthy();
	});

	it('names the numbered parts of the eye', () => {
		render(EyeDiagram, { props: { parts: ['lens', 'retina'] }, context: ru() });
		expect(screen.getAllByRole('listitem').map((node) => node.textContent)).toEqual([
			'Хрусталик',
			'Сетчатка'
		]);
	});

	it.each(TOKEN_COLOR_TOPIC)('describes %s next to its figure', (topic) => {
		const view = render(ColorTopicStory, { props: { topic }, context: ru() });
		expect(screen.getByRole('figure', { name: COLOR_TOPIC[topic].title.ru })).toBeTruthy();
		expect(view.container.querySelector('.c-color-topic__figure')!.children.length).toBe(1);
	});
});
