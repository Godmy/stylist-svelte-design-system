/** Echo of a concert hall for a `ConvolverNode`; it is the same every time. */
export function createHallEcho(context: BaseAudioContext, seconds = 2.6): AudioBuffer {
	const echo = context.createBuffer(2, Math.ceil(context.sampleRate * seconds), context.sampleRate);
	let dice = 7;
	for (const side of [0, 1]) {
		const wave = echo.getChannelData(side);
		let soft = 0;
		for (let at = 0; at < wave.length; at += 1) {
			dice = (dice * 16807) % 2147483647;
			const rest = 1 - at / wave.length;
			// The walls swallow high sounds, the later the more.
			soft += (dice / 1073741823.5 - 1 - soft) * (0.15 + 0.6 * rest);
			wave[at] = soft * rest ** 3;
		}
	}
	return echo;
}
