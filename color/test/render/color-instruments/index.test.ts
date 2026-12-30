import { afterEach, describe, expect, it, vi } from 'vitest';
import { cleanup, fireEvent, render, screen } from '@testing-library/svelte';
import ColorInstruments from '$stylist/color/component/molecule/color-instruments/index.svelte';

afterEach(cleanup);

const press = (name: string) => fireEvent.click(screen.getByRole('button', { name }));

describe('ColorInstruments', () => {
	it('gives the whole piece to one instrument and back', async () => {
		const oninstrument = vi.fn();
		const suggested = [['strings'], ['harp']] as const;
		render(ColorInstruments, {
			props: { voices: 2, instruments: suggested, suggested, oninstrument }
		});
		await press('organ');
		expect(oninstrument).toHaveBeenCalledWith('organ');
		expect(screen.getByRole('button', { name: 'Voice 2: organ' })).toBeTruthy();
		await press('As the piece was written');
		expect(screen.getByRole('button', { name: 'Voice 2: harp' })).toBeTruthy();
	});

	it('adds and removes instruments of one voice', async () => {
		render(ColorInstruments, { props: { voices: 2, instruments: [['strings'], ['harp']] } });
		await press('Voice 2: harp');
		await press('bells');
		expect(screen.getByRole('button', { name: 'Voice 2: harp, bells' })).toBeTruthy();
		await press('harp');
		await press('bells');
		expect(screen.getByRole('button', { name: 'Voice 2: silent' })).toBeTruthy();
		expect(screen.getByRole('button', { name: 'Voice 1: strings' })).toBeTruthy();
	});

	it('does not ask for a voice when there is one', () => {
		render(ColorInstruments, { props: { instruments: [['piano']] } });
		expect(screen.queryByRole('group', { name: 'Whose instruments to choose' })).toBeNull();
		expect(screen.getByRole('button', { name: 'piano', pressed: true })).toBeTruthy();
	});
});
