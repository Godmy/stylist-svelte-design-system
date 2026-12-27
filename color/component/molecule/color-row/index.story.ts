import StoryComponent from '$stylist/color/component/molecule/color-row/index.svelte';
import type { RecipeColorRow } from '$stylist/color/interface/recipe/color-row';
import type { ContractStory } from '$stylist/html/interface/contract/story';

export default {
	component: StoryComponent,
	title: 'ColorRow',
	description: 'Sixteen steps with pairs, or the twenty-four colours of Gidoni’s console.',
	args: { palette: 'sixteen' },
	controls: { palette: { type: 'select', options: ['sixteen', 'console'] } },
	presets: { console: { palette: 'console' } }
} satisfies ContractStory<RecipeColorRow>;
