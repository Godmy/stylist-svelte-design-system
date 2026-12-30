/** How an instrument sounds: what its tone is made of and how the tone lives. */
export type ColorInstrumentVoice = {
	readonly wave: OscillatorType;
	/** Partials: multiples of the frequency and their shares. */
	readonly partials: readonly (readonly [ratio: number, share: number])[];
	/** Players in unison: how many cents each one is off; they sit from left to right. */
	readonly players: readonly number[];
	/** Seconds to the full sound. */
	readonly attack: number;
	/** Seconds in which a struck tone of C4 fades to a third; a sustained one does not fade. */
	readonly decay?: number;
	/** Whether a struck tone rings on after its note. */
	readonly rings?: boolean;
	/** Seconds from the end of the note to silence. */
	readonly release: number;
	/** Highest partial that passes at the full sound. */
	readonly brightness?: number;
	/** Resonances of the voice in hertz. */
	readonly formants?: readonly number[];
	/** Depth of the vibrato in cents. */
	readonly vibrato?: number;
	/** Share of the noise of breath. */
	readonly breath?: number;
	/** Loudness against the other instruments. */
	readonly level: number;
};
