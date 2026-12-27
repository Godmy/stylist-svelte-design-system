import type { ColorScaleAchromatic } from '$stylist/color/type/alias/color-scale-achromatic';
import type { ColorScaleStep } from '$stylist/color/type/alias/color-scale-step';
import type { ColorScaleEntry } from '$stylist/color/type/object/color-scale-entry';

/**
 * Florian Yuryev's associative system of colour designations (1961). Colours and wavelengths
 * follow figure 2 of "Prometheus", notes and vowels follow frame 99 of the filmstrip.
 */
export const COLOR_SCALE: Readonly<Record<ColorScaleStep | ColorScaleAchromatic, ColorScaleEntry>> =
	{
		scarlet: {
			hex: '#ee1c25',
			wavelength: 660,
			note: 'C',
			cyrillic: 'о',
			latin: 'o',
			bengali: 'ও',
			katakana: 'ヲ'
		},
		orange: { hex: '#f58221', wavelength: 600, note: 'C♯', cyrillic: 'оа' },
		yellow: {
			hex: '#ffcb06',
			wavelength: 585,
			note: 'D',
			cyrillic: 'а',
			latin: 'a',
			bengali: 'অ',
			katakana: 'ア'
		},
		'yellow-green': {
			hex: '#cbdb2b',
			wavelength: 580,
			note: 'D♯',
			cyrillic: 'я',
			latin: 'ja',
			bengali: 'য়া',
			katakana: 'ヤ'
		},
		'warm-green': {
			hex: '#a5b639',
			wavelength: 570,
			note: 'E',
			cyrillic: 'э',
			latin: 'e',
			bengali: 'এ',
			katakana: 'エ'
		},
		green: { hex: '#5fbb46', wavelength: 560, note: 'F', cyrillic: 'е', latin: 'je' },
		emerald: { hex: '#009b97', wavelength: 533, note: 'F♯', cyrillic: 'еи' },
		sky: {
			hex: '#2aaae1',
			wavelength: 500,
			note: 'G',
			cyrillic: 'и',
			latin: 'i',
			bengali: 'ই',
			katakana: 'イ'
		},
		blue: { hex: '#3e59a8', wavelength: 485, note: 'G♯', cyrillic: 'ы', bengali: 'ঈ' },
		violet: {
			hex: '#8266ac',
			wavelength: 380,
			note: 'A',
			cyrillic: 'ю',
			latin: 'ju',
			bengali: 'য়ু',
			katakana: 'ユ'
		},
		purple: {
			hex: '#b41e8e',
			wavelength: -570,
			note: 'A♯',
			cyrillic: 'у',
			latin: 'u',
			bengali: 'উ',
			katakana: 'ウ'
		},
		pink: {
			hex: '#ee3898',
			wavelength: 760,
			note: 'B',
			cyrillic: 'ё',
			latin: 'jo',
			katakana: 'ヨ'
		},
		black: { hex: '#231f20', note: '𝄽' },
		gray: { hex: '#939598', note: 'p' },
		white: { hex: '#ffffff', note: 'ff' }
	};
