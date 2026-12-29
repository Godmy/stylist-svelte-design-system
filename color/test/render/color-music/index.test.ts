import { afterEach, describe, expect, it, vi } from 'vitest';
import { cleanup, fireEvent, render, screen } from '@testing-library/svelte';
import { ManagerColorMelodyPlayer } from '$stylist/color/class/manager/color-melody-player';
import ColorAlphabet from '$stylist/color/component/molecule/color-alphabet/index.svelte';
import ColorChord from '$stylist/color/component/molecule/color-chord/index.svelte';
import ColorKeyScale from '$stylist/color/component/molecule/color-key-scale/index.svelte';
import ColorKeyboard from '$stylist/color/component/molecule/color-keyboard/index.svelte';
import ColorText from '$stylist/color/component/molecule/color-text/index.svelte';
import ColorVerse from '$stylist/color/component/molecule/color-verse/index.svelte';
import ColorComposer from '$stylist/color/component/organism/color-composer/index.svelte';
import ColorLightPart from '$stylist/color/component/organism/color-light-part/index.svelte';
import ColorRules from '$stylist/color/component/organism/color-rules/index.svelte';
import { ManagerLocaleContext } from '$stylist/localization/class/manager/locale-context';
import { LOCALIZATION_LOCALE_CONTEXT } from '$stylist/localization/const/value/locale-context';

afterEach(() => {
	cleanup();
	vi.useRealTimers();
	vi.restoreAllMocks();
	vi.unstubAllGlobals();
});

const ru = () =>
	new Map([[LOCALIZATION_LOCALE_CONTEXT, { ...ManagerLocaleContext.DEFAULT, locale: 'ru' }]]);

describe('colour music components', () => {
	it('reports the pressed key', async () => {
		const onnote = vi.fn();
		render(ColorKeyboard, { props: { octaves: [3, 4], onnote }, context: ru() });
		expect(screen.getAllByRole('button')).toHaveLength(24);
		await fireEvent.click(screen.getByRole('button', { name: 'F♯4, изумрудный' }));
		expect(onnote).toHaveBeenCalledWith({ step: 'emerald', octave: 4 });
	});

	it('names the chord from the bass up', () => {
		render(ColorChord, { props: { root: 'scarlet', inversion: 1 } });
		expect(screen.getByRole('img').getAttribute('aria-label')).toBe(
			'C major chord from the bass up: E, G, C'
		);
	});

	it('shows seven colours of a key and its general colour', () => {
		render(ColorKeyScale, { props: { tonic: 'scarlet' }, context: ru() });
		expect(screen.getAllByRole('listitem')).toHaveLength(7);
		expect(screen.getByText('общий колорит: жёлтый')).toBeTruthy();
	});

	it('makes vowels buttons only with a handler', async () => {
		const view = render(ColorAlphabet, { context: ru() });
		expect(screen.queryByRole('button')).toBeNull();
		const onvowel = vi.fn();
		await view.rerender({ onvowel });
		await fireEvent.click(screen.getByRole('button', { name: 'у: пурпурный, A♯' }));
		expect(onvowel).toHaveBeenCalledWith({ step: 'purple', octave: 4 });
	});

	it('reads as the source text in both modes', async () => {
		const text = 'Белый снег,  идёт\nс утрА';
		const view = render(ColorText, { props: { text } });
		expect(view.container.querySelector('p')!.textContent).toBe(text);
		await view.rerender({ mode: 'syllables' });
		expect(view.container.querySelector('p')!.textContent).toBe(text);
	});

	it('composes from a verse, marks notes outside the key and undoes', async () => {
		render(ColorComposer, { props: { text: 'мама, у', key: 'c' }, context: ru() });
		await fireEvent.click(screen.getByRole('button', { name: 'Превратить стихи в мелодию' }));
		const notes = screen.getByRole<HTMLTextAreaElement>('textbox', { name: 'Ноты' });
		expect(notes.value).toBe('D4[ма] D4[ма] - A#4[у]');
		expect(screen.getAllByRole('img', { name: 'вне тональности' })).toHaveLength(1);
		await fireEvent.click(screen.getByRole('button', { name: 'Отменить' }));
		await fireEvent.click(screen.getByRole('button', { name: 'Пауза' }));
		expect(notes.value).toBe('D4[ма] D4[ма] - -');
		await fireEvent.input(notes, { target: { value: 'C4 хм' } });
		expect(screen.getByRole('alert').textContent).toContain('хм');
	});

	it('opens an example and stacks a chord', async () => {
		render(ColorComposer, { context: ru() });
		const works = screen.getByRole<HTMLSelectElement>('combobox', { name: 'Пример' });
		await fireEvent.change(works, { target: { value: 'ave-maria' } });
		const notes = screen.getByRole<HTMLTextAreaElement>('textbox', { name: 'Ноты' });
		expect(notes.value).toContain('C5[А]:1.5');
		expect(screen.getByText(/Франц Шуберт/)).toBeTruthy();
		await fireEvent.input(notes, { target: { value: 'C4' } });
		await fireEvent.click(screen.getByRole('checkbox', { name: 'Добавлять к последнему аккорду' }));
		vi.stubGlobal('AudioContext', undefined);
		vi.spyOn(ManagerColorMelodyPlayer.prototype, 'sound').mockImplementation(() => {});
		await fireEvent.click(screen.getByRole('button', { name: 'E4, тёплый зелёный' }));
		await fireEvent.click(screen.getByRole('button', { name: 'E4, тёплый зелёный' }));
		expect(notes.value).toBe('C4+E4');
	});

	it('sets a metre, joins notes by a slur and names wrong bar lines', async () => {
		vi.spyOn(ManagerColorMelodyPlayer.prototype, 'sound').mockImplementation(() => {});
		render(ColorComposer, { props: { notation: 'C4:3 D4' }, context: ru() });
		const notes = screen.getByRole<HTMLTextAreaElement>('textbox', { name: 'Ноты' });
		await fireEvent.change(screen.getByRole('combobox', { name: 'Размер' }), {
			target: { value: '3/4' }
		});
		expect(notes.value).toBe('3/4 C4:3 | D4');
		await fireEvent.click(screen.getByRole('checkbox', { name: 'Лига от последней ноты' }));
		await fireEvent.click(screen.getByRole('button', { name: 'E4, тёплый зелёный' }));
		expect(notes.value).toBe('3/4 C4:3 | (D4 E4)');
		await fireEvent.click(screen.getByRole('button', { name: 'Отменить' }));
		expect(notes.value).toBe('3/4 C4:3 | D4');
		await fireEvent.input(notes, { target: { value: '3/4 C4:3 | D4 | E4:2' } });
		expect(screen.getByText(/не сходятся тактовые черты.*: 2$/)).toBeTruthy();
	});

	it('writes a second voice with a tremolo and a fermata', async () => {
		vi.spyOn(ManagerColorMelodyPlayer.prototype, 'sound').mockImplementation(() => {});
		const view = render(ColorComposer, { props: { notation: '4/4 E5:2 D5:2' }, context: ru() });
		const notes = screen.getByRole<HTMLTextAreaElement>('textbox', { name: 'Ноты' });
		await fireEvent.change(screen.getByRole('combobox', { name: 'Голос' }), {
			target: { value: '1' }
		});
		expect(screen.getByRole<HTMLButtonElement>('button', { name: 'Отменить' }).disabled).toBe(true);
		await fireEvent.click(screen.getByRole('checkbox', { name: 'Тремоло' }));
		await fireEvent.click(screen.getByRole('checkbox', { name: 'Фермата' }));
		await fireEvent.click(screen.getByRole('button', { name: 'C4, алый' }));
		expect(notes.value).toBe('4/4 E5:2 D5:2 | // C4*^');
		expect(screen.getByRole('list', { name: 'Голос 2' })).toBeTruthy();
		expect(screen.getByRole('img', { name: 'фермата' })).toBeTruthy();
		expect(view.container.querySelectorAll('.c-color-melody__layer--tremolo')).toHaveLength(1);
		await fireEvent.click(screen.getByRole('button', { name: 'Отменить' }));
		expect(notes.value).toBe('4/4 E5:2 D5:2 |');
	});

	it('changes the light at most six times a second', async () => {
		vi.useFakeTimers();
		vi.spyOn(ManagerColorMelodyPlayer.prototype, 'play').mockImplementation(
			(_voices, _tempo, onnote) => {
				onnote([0]);
				setTimeout(() => onnote([1]), 50);
				setTimeout(() => onnote([2]), 100);
			}
		);
		render(ColorComposer, { props: { notation: 'C4:0.25 D4:0.25 G4:4' }, context: ru() });
		const light = () =>
			screen.getByRole('img', { name: 'Цвет текущего звука' }).querySelector('span')?.style
				.backgroundColor;
		await fireEvent.click(screen.getByRole('button', { name: 'Играть' }));
		await vi.advanceTimersByTimeAsync(10);
		const first = light();
		await vi.advanceTimersByTimeAsync(120);
		expect(light()).toBe(first);
		await vi.advanceTimersByTimeAsync(60);
		expect(light()).not.toBe(first);
	});

	it('turns the rests of a verse off', async () => {
		render(ColorComposer, { props: { text: 'мама, у' }, context: ru() });
		await fireEvent.click(screen.getByRole('checkbox', { name: 'Паузы на знаках препинания' }));
		await fireEvent.click(screen.getByRole('button', { name: 'Превратить стихи в мелодию' }));
		expect(screen.getByRole<HTMLTextAreaElement>('textbox', { name: 'Ноты' }).value).toBe(
			'D4[ма] D4[ма] A#4[у]'
		);
	});

	it('counts the beats of verse lines', () => {
		render(ColorVerse, { props: { text: 'держИте шаг!\nне дрЕмлет' }, context: ru() });
		expect(screen.getByRole('img').getAttribute('aria-label')).toBe(
			'Ритм стиха: дер-жи-те шаг (долей: 6); не дрем-лет (долей: 4)'
		);
	});

	it('moves the light through the bars', async () => {
		vi.useFakeTimers();
		render(ColorLightPart, {
			props: {
				strands: ['a4 b4'],
				palette: { a: '#ff0000', b: '#0000ff' },
				division: 4,
				tempo: 60
			},
			context: ru()
		});
		const light = () =>
			screen.getByRole('img', { name: 'Свет текущего такта' }).querySelector('span')!.style
				.backgroundColor;
		expect(light()).toBe('rgb(255, 0, 0)');
		await fireEvent.click(screen.getByRole('button', { name: 'Пустить свет' }));
		await vi.advanceTimersByTimeAsync(1000);
		expect(light()).toBe('rgb(0, 0, 255)');
		expect(screen.getByText('Такт 2 из 2')).toBeTruthy();
		await vi.advanceTimersByTimeAsync(2000);
		expect(screen.getByRole('button', { name: 'Пустить свет' })).toBeTruthy();
	});

	it('lists the rules and skips unknown keys', async () => {
		const view = render(ColorRules, { context: ru() });
		expect(screen.getAllByRole('listitem')).toHaveLength(16);
		expect(screen.getByText('Гласная — это цвет и нота')).toBeTruthy();
		await view.rerender({ rules: ['note', 'missing'] });
		expect(screen.getAllByRole('listitem')).toHaveLength(1);
	});
});
