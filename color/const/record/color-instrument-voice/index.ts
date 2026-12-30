import type { ColorInstrument } from '$stylist/color/type/alias/color-instrument';
import type { ColorInstrumentVoice } from '$stylist/color/type/object/color-instrument-voice';

/** Sound of every instrument, made without recordings. The plain tone belongs to the player. */
export const COLOR_INSTRUMENT_VOICE: Readonly<
	Record<Exclude<ColorInstrument, 'tone'>, ColorInstrumentVoice>
> = {
	strings: {
		wave: 'sawtooth',
		partials: [[1, 1]],
		players: [-8, 0, 7],
		attack: 0.09,
		release: 0.35,
		brightness: 5,
		vibrato: 9,
		level: 1.2
	},
	brass: {
		wave: 'sawtooth',
		partials: [[1, 1]],
		players: [-4, 4],
		attack: 0.05,
		release: 0.2,
		brightness: 7,
		vibrato: 4,
		level: 1.15
	},
	choir: {
		wave: 'sawtooth',
		partials: [[1, 1]],
		players: [-11, -3, 9],
		attack: 0.14,
		release: 0.45,
		formants: [650, 1080, 2650],
		vibrato: 14,
		level: 2.2
	},
	organ: {
		wave: 'sine',
		partials: [
			[0.5, 0.35],
			[1, 1],
			[2, 0.6],
			[3, 0.25],
			[4, 0.3],
			[8, 0.1]
		],
		players: [0],
		attack: 0.03,
		release: 0.15,
		level: 0.45
	},
	flute: {
		wave: 'sine',
		partials: [
			[1, 1],
			[2, 0.28],
			[3, 0.1],
			[4, 0.03]
		],
		players: [0],
		attack: 0.06,
		release: 0.15,
		vibrato: 12,
		breath: 0.05,
		level: 0.6
	},
	piano: {
		wave: 'sine',
		partials: [
			[1, 1],
			[2.001, 0.5],
			[3.004, 0.28],
			[4.009, 0.16],
			[5.017, 0.1],
			[6.03, 0.06],
			[8.07, 0.03]
		],
		players: [-1, 1],
		attack: 0.004,
		decay: 1.1,
		release: 0.3,
		level: 0.9
	},
	harp: {
		wave: 'triangle',
		partials: [
			[1, 1],
			[2, 0.35],
			[3, 0.12]
		],
		players: [0],
		attack: 0.004,
		decay: 0.6,
		rings: true,
		release: 0.3,
		level: 1
	},
	bells: {
		wave: 'sine',
		// The minor third above the strike note is what makes a bell a bell.
		partials: [
			[0.5, 0.35],
			[1, 1],
			[1.2, 0.3],
			[2, 0.5],
			[3.01, 0.2],
			[4.17, 0.12]
		],
		players: [0],
		attack: 0.003,
		decay: 1,
		rings: true,
		release: 0.5,
		level: 0.6
	},
	timpani: {
		wave: 'sine',
		partials: [
			[1, 1],
			[1.5, 0.55],
			[1.98, 0.35],
			[2.44, 0.2]
		],
		players: [0],
		attack: 0.004,
		decay: 0.3,
		rings: true,
		release: 0.3,
		level: 1
	}
};
