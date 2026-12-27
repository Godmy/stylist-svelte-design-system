import StoryComponent from '$stylist/color/component/molecule/color-palette/index.svelte';
import type { RecipeColorPalette } from '$stylist/color/interface/recipe/color-palette';
import type { ContractStory } from '$stylist/html/interface/contract/story';

export default {
	component: StoryComponent,
	title: 'ColorPalette',
	description: 'Sixteen steps with pairs, or the twenty-four colours of Gidoni’s console.',
	args: { palette: 'sixteen' },
	controls: { palette: { type: 'select', options: ['sixteen', 'console'] } },
	presets: { console: { palette: 'console' } }
} satisfies ContractStory<RecipeColorPalette>;
