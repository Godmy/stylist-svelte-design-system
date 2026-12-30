import StoryComponent from '$stylist/color/component/page/color-playlist/index.svelte';
import { TOKEN_COLOR_CATALOG } from '$stylist/color/const/array/color-catalog';
import type { RecipeColorPlaylist } from '$stylist/color/interface/recipe/color-playlist';
import type { ContractStory } from '$stylist/html/interface/contract/story';

export default {
	component: StoryComponent,
	title: 'ColorPlaylist',
	description: 'Choose a catalogue and a piece, listen to it, see its colours and change it.',
	args: { catalog: 'winter' },
	controls: { catalog: { type: 'select', options: TOKEN_COLOR_CATALOG } },
	layout: 'fullscreen'
} satisfies ContractStory<RecipeColorPlaylist>;
