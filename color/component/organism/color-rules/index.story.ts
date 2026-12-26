import StoryComponent from '$stylist/color/component/organism/color-rules/index.svelte';
import type { RecipeColorRules } from '$stylist/color/interface/recipe/color-rules';
import type { ContractStory } from '$stylist/html/interface/contract/story';

export default {
	component: StoryComponent,
	title: 'ColorRules',
	description: 'Rules of Yuryev’s system for composing colour music.',
	args: {},
	controls: { rules: { type: 'json', example: ['note', 'vowel', 'stress'] } }
} satisfies ContractStory<RecipeColorRules>;
