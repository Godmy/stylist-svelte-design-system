import StoryComponent from '$stylist/color/component/molecule/electromagnetic-scale/index.svelte';
import type { RecipeElectromagneticScale } from '$stylist/color/interface/recipe/electromagnetic-scale';
import type { ContractStory } from '$stylist/html/interface/contract/story';

export default {
	component: StoryComponent,
	title: 'ElectromagneticScale',
	description: 'Visible light among other electromagnetic waves on a logarithmic scale.',
	args: {},
	controls: { bands: { type: 'json', example: ['ultraviolet', 'visible', 'infrared'] } },
	presets: { neighbours: { bands: ['ultraviolet', 'visible', 'infrared'] } }
} satisfies ContractStory<RecipeElectromagneticScale>;
