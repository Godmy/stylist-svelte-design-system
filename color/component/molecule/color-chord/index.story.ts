import StoryComponent from '$stylist/color/component/molecule/color-chord/index.svelte';
import { TOKEN_COLOR_SCALE_STEP } from '$stylist/color/const/array/color-scale-step';
import type { RecipeColorChord } from '$stylist/color/interface/recipe/color-chord';
import type { ContractStory } from '$stylist/html/interface/contract/story';

export default {
	component: StoryComponent,
	title: 'ColorChord',
	description:
		'Triad as nested colours, the bass outside: circles are naturals, diamonds sharps, squares flats.',
	args: { root: 'orange', mode: 'major', inversion: 0, view: 'nested' },
	controls: {
		root: { type: 'select', options: TOKEN_COLOR_SCALE_STEP },
		mode: { type: 'select', options: ['major', 'minor'] },
		inversion: { type: 'select', options: [0, 1, 2] },
		view: { type: 'select', options: ['nested', 'layers'] }
	},
	presets: {
		natural: { root: 'scarlet' },
		sharp: { root: 'yellow' },
		sixth: { inversion: 1 },
		sixFour: { inversion: 2 },
		minor: { root: 'purple', mode: 'minor', view: 'layers' }
	}
} satisfies ContractStory<RecipeColorChord>;
