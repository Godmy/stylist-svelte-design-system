import StoryComponent from '$stylist/color/component/molecule/color-mix-figure/index.svelte';
import type { RecipeColorMixFigure } from '$stylist/color/interface/recipe/color-mix-figure';
import type { ContractStory } from '$stylist/html/interface/contract/story';

export default {
	component: StoryComponent,
	title: 'ColorMixFigure',
	description: 'Three overlapping circles with a given colour for every overlap.',
	args: {
		colors: ['#ff0000', '#00ff00', '#0000ff'],
		mixture: {
			firstSecond: '#ffff00',
			secondThird: '#00ffff',
			thirdFirst: '#ff00ff',
			all: '#ffffff'
		},
		label: 'Red, green and blue light',
		surface: '#000000'
	},
	controls: { surface: { type: 'color' }, label: { type: 'text' } }
} satisfies ContractStory<RecipeColorMixFigure>;
