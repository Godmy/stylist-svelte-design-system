import StoryComponent from '$stylist/color/component/organism/color-harmony/index.svelte';
import { TOKEN_COLOR_HARMONY_AUTHOR } from '$stylist/color/const/array/color-harmony-author';
import type { RecipeColorHarmony } from '$stylist/color/interface/recipe/color-harmony';
import type { ContractStory } from '$stylist/html/interface/contract/story';

export default {
	component: StoryComponent,
	title: 'ColorHarmony',
	description: 'How Aristotle and Leonardo put colours together.',
	args: { author: 'leonardo' },
	controls: { author: { type: 'select', options: TOKEN_COLOR_HARMONY_AUTHOR } }
} satisfies ContractStory<RecipeColorHarmony>;
