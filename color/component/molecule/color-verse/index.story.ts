import StoryComponent from '$stylist/color/component/molecule/color-verse/index.svelte';
import { TOKEN_COLOR_VERSE_VIEW } from '$stylist/color/const/array/color-verse-view';
import { COLOR_WORK } from '$stylist/color/const/record/color-work';
import type { RecipeColorVerse } from '$stylist/color/interface/recipe/color-verse';
import type { ContractStory } from '$stylist/html/interface/contract/story';

export default {
	component: StoryComponent,
	title: 'ColorVerse',
	description: 'Rhythm of a verse: lines in one scale, a stressed syllable is twice as wide.',
	args: { text: COLOR_WORK['blok-twelve'].text ?? '', view: 'march' },
	controls: {
		text: { type: 'text' },
		view: { type: 'select', options: TOKEN_COLOR_VERSE_VIEW }
	},
	presets: {
		wave: { text: COLOR_WORK['blok-azure'].text ?? '', view: 'wave' },
		path: { text: COLOR_WORK['blok-path'].text ?? '' }
	}
} satisfies ContractStory<RecipeColorVerse>;
