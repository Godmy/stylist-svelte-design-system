import StoryComponent from '$stylist/color/component/page/color-playlist/index.svelte';
import type { RecipeColorPlaylist } from '$stylist/color/interface/recipe/color-playlist';
import type { ContractStory } from '$stylist/html/interface/contract/story';

export default {
	component: StoryComponent,
	title: 'ColorPlaylist',
	description: 'Choose one of the New Year pieces, listen to it, see its colours and change it.',
	args: {},
	layout: 'fullscreen'
} satisfies ContractStory<RecipeColorPlaylist>;
