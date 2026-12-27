import StoryComponent from '$stylist/color/component/organism/color-vowel-table/index.svelte';
import type { RecipeColorVowelTable } from '$stylist/color/interface/recipe/color-vowel-table';
import type { ContractStory } from '$stylist/html/interface/contract/story';

export default {
	component: StoryComponent,
	title: 'ColorVowelTable',
	description: 'Colours of letters by Yuryev, Rimbaud, Khlebnikov, Bely, Zhuravlev and a survey.',
	args: {},
	controls: { authors: { type: 'json', example: ['yuryev', 'rimbaud'] } }
} satisfies ContractStory<RecipeColorVowelTable>;
