import StoryComponent from '$stylist/color/component/molecule/color-mix-additive/index.svelte';
import type { RecipeColorMixAdditive } from '$stylist/color/interface/recipe/color-mix-additive';
import type { ContractStory } from '$stylist/html/interface/contract/story';

export default {
	component: StoryComponent,
	title: 'ColorMixAdditive',
	description: 'Three light beams overlap: intensities add up, and full primaries give white.',
	args: { colors: ['#ff0000', '#00ff00', '#0000ff'] },
	controls: { colors: { type: 'json', example: ['#ff0000', '#00ff00', '#0000ff'] } },
	presets: { dim: { colors: ['#990000', '#009900', '#000099'] } }
} satisfies ContractStory<RecipeColorMixAdditive>;
