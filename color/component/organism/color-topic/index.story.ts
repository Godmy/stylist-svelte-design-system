import StoryComponent from '$stylist/color/component/organism/color-topic/index.svelte';
import { TOKEN_COLOR_TOPIC } from '$stylist/color/const/array/color-topic';
import type { RecipeColorTopic } from '$stylist/color/interface/recipe/color-topic';
import type { ContractStory } from '$stylist/html/interface/contract/story';

export default {
	component: StoryComponent,
	title: 'ColorTopic',
	description:
		'Figure with a description for the reader: what it shows, its limits and its source.',
	args: { topic: 'prism-dispersion' },
	controls: { topic: { type: 'select', options: TOKEN_COLOR_TOPIC } }
} satisfies ContractStory<RecipeColorTopic>;
