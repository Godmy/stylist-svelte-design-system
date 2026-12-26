import StoryComponent from '$stylist/color/component/molecule/color-alphabet/index.svelte';
import type { RecipeColorAlphabet } from '$stylist/color/interface/recipe/color-alphabet';
import type { ContractStory } from '$stylist/html/interface/contract/story';

export default {
	component: StoryComponent,
	title: 'ColorAlphabet',
	description: 'Vowels with their colours and notes.',
	args: { script: 'cyrillic' },
	controls: { script: { type: 'select', options: ['cyrillic', 'latin'] } }
} satisfies ContractStory<RecipeColorAlphabet>;
