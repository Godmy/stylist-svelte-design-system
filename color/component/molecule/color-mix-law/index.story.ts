import StoryComponent from '$stylist/color/component/molecule/color-mix-law/index.svelte';
import type { RecipeColorMixLaw } from '$stylist/color/interface/recipe/color-mix-law';
import type { ContractStory } from '$stylist/html/interface/contract/story';

export default {
	component: StoryComponent,
	title: 'ColorMixLaw',
	description: 'Three laws of optical mixing with calculated sums.',
	args: { law: 1 },
	controls: { law: { type: 'select', options: [1, 2, 3] } },
	presets: { second: { law: 2 }, third: { law: 3 } }
} satisfies ContractStory<RecipeColorMixLaw>;
