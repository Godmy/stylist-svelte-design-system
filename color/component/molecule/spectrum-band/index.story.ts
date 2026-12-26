import StoryComponent from '$stylist/color/component/molecule/spectrum-band/index.svelte';
import type { RecipeSpectrumBand } from '$stylist/color/interface/recipe/spectrum-band';
import type { ContractStory } from '$stylist/html/interface/contract/story';

export default {
	component: StoryComponent,
	title: 'SpectrumBand',
	description: 'Visible spectrum with wavelengths, continuous or divided into areas.',
	args: { min: 400, max: 780, mode: 'continuous' },
	controls: {
		min: { type: 'range', min: 380, max: 600, step: 10 },
		max: { type: 'range', min: 610, max: 780, step: 10 },
		mode: { type: 'select', options: ['continuous', 'bands'] },
		marks: { type: 'json', example: [400, 500, 600, 700] }
	},
	presets: { areas: { mode: 'bands' } }
} satisfies ContractStory<RecipeSpectrumBand>;
