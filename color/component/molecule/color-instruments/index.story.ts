import StoryComponent from '$stylist/color/component/molecule/color-instruments/index.svelte';
import type { RecipeColorInstruments } from '$stylist/color/interface/recipe/color-instruments';
import type { ContractStory } from '$stylist/html/interface/contract/story';

export default {
	component: StoryComponent,
	title: 'ColorInstruments',
	description: 'Choose which instruments play the whole piece or each of its voices.',
	args: {
		voices: 3,
		instruments: [['strings', 'flute'], ['brass'], ['timpani']],
		suggested: [['strings', 'flute'], ['brass'], ['timpani']]
	},
	controls: { voices: { type: 'range', min: 1, max: 6, step: 1 } },
	presets: { piano: { voices: 1, instruments: [['piano']], suggested: undefined } }
} satisfies ContractStory<RecipeColorInstruments>;
