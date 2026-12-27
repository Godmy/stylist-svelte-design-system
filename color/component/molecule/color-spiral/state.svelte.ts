import { resolveNoteLayers } from '$stylist/color/function/resolve/note-layers';
import type { RecipeColorSpiral } from '$stylist/color/interface/recipe/color-spiral';

/** Beads of ColorSpiral on an Archimedean spiral, at equal distances along it. */
export function createColorSpiralState(getProps: () => RecipeColorSpiral) {
	const props = $derived(getProps());
	const beads = $derived.by(() => {
		let angle = Math.PI * 1.5;
		return props.notes.map((note) => {
			const distance = (angle * 34) / (2 * Math.PI);
			const bead = {
				x: distance * Math.sin(angle),
				y: -distance * Math.cos(angle),
				// Long notes are bigger; a rest is a small black bead.
				radius: note.tone ? Math.min(8 + note.beats * 1.5, 12) : 4,
				colors: note.tone
					? resolveNoteLayers(note, props.system)
							.map((layer) => layer.hex)
							.toReversed()
					: ['#231f20']
			};
			angle += 25 / distance;
			return bead;
		});
	});
	return {
		get beads() {
			return beads;
		},
		get path() {
			return beads.map((bead) => `${bead.x.toFixed(1)},${bead.y.toFixed(1)}`).join(' ');
		},
		get size() {
			return 18 + Math.max(24, ...beads.map((bead) => Math.hypot(bead.x, bead.y)));
		},
		/** Notes in turn for assistive technology. */
		names(rest: string) {
			return props.notes
				.map(
					(note) =>
						resolveNoteLayers(note)
							.map((layer) => layer.name)
							.join('+') || rest
				)
				.join(', ');
		}
	};
}
export default createColorSpiralState;
