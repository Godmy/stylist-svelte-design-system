import type { RecipeColorVisionModel } from '$stylist/color/interface/recipe/color-vision-model';

/** Nodes and links of ColorVisionModel for the chosen theory. */
export function createColorVisionModelState(getProps: () => RecipeColorVisionModel) {
	const props = $derived(getProps());
	const model = $derived(props.model ?? 'staged');
	const cones = $derived(
		model === 'opponent'
			? []
			: [
					{ x: 190, hex: '#ee1c25' },
					{ x: 290, hex: '#5fbb46' },
					{ x: 390, hex: '#3e59a8' }
				]
	);
	const channels = $derived(
		model === 'trichromatic'
			? []
			: [
					{ x: 190, first: '#ee1c25', second: '#5fbb46' },
					{ x: 290, first: '#ffffff', second: '#231f20' },
					{ x: 390, first: '#ffcb06', second: '#3e59a8' }
				]
	);
	const coneY = 40;
	const channelY = $derived(model === 'staged' ? 130 : 40);
	const brainY = $derived(model === 'staged' ? 210 : 130);
	// Red–green compares two cone types, light–dark adds them, yellow–blue compares them with the
	// third one.
	const links = $derived.by(() => {
		if (model !== 'staged') return [];
		return [
			[0, 0],
			[1, 0],
			[0, 1],
			[1, 1],
			[0, 2],
			[1, 2],
			[2, 2]
		].map(([cone, channel]) => ({
			path: `M${cones[cone].x} ${coneY + 20}L${channels[channel].x} ${channelY - 20}`,
			hex: cones[cone].hex
		}));
	});
	const outputs = $derived(
		(model === 'trichromatic' ? cones : channels).map(({ x }) => ({
			x,
			path: `M${x} ${(model === 'trichromatic' ? coneY : channelY) + 20}V${brainY - 4}`
		}))
	);
	return {
		get model() {
			return model;
		},
		get cones() {
			return cones;
		},
		get channels() {
			return channels;
		},
		get links() {
			return links;
		},
		get outputs() {
			return outputs;
		},
		get coneY() {
			return coneY;
		},
		get channelY() {
			return channelY;
		},
		get brainY() {
			return brainY;
		}
	};
}
export default createColorVisionModelState;
