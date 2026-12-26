import StoryComponent from '$stylist/color/component/molecule/color-keyboard/index.svelte';
import type { RecipeColorKeyboard } from '$stylist/color/interface/recipe/color-keyboard';
import type { ContractStory } from '$stylist/html/interface/contract/story';

export default {
	component: StoryComponent,
	title: 'ColorKeyboard',
	description: 'Piano keys in the colours of Yuryev’s scale; the octave changes the lightness.',
	args: { octaves: [4, 5] },
	controls: { octaves: { type: 'json', example: [3, 4, 5] } },
	presets: {
		seven: { octaves: [1, 2, 3, 4, 5, 6, 7] },
		major: { scale: ['scarlet', 'yellow', 'warm-green', 'green', 'sky', 'violet', 'pink'] }
	}
} satisfies ContractStory<RecipeColorKeyboard>;
