import StoryComponent from '$stylist/color/component/organism/color-note-table/index.svelte';
import type { RecipeColorNoteTable } from '$stylist/color/interface/recipe/color-note-table';
import type { ContractStory } from '$stylist/html/interface/contract/story';

export default {
	component: StoryComponent,
	title: 'ColorNoteTable',
	description: 'Colours of the twelve notes by Yuryev, Newton, Castel, Helmholtz and others.',
	args: {},
	controls: { authors: { type: 'json', example: ['yuryev', 'scriabin'] } }
} satisfies ContractStory<RecipeColorNoteTable>;
