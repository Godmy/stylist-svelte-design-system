import StoryComponent from '$stylist/color/component/organism/color-composer/index.svelte';
import { TOKEN_COLOR_KEY } from '$stylist/color/const/array/color-key';
import { TOKEN_COLOR_MELODY_VIEW } from '$stylist/color/const/array/color-melody-view';
import { TOKEN_COLOR_NOTE_AUTHOR } from '$stylist/color/const/array/color-note-author';
import { TOKEN_COLOR_TIMBRE } from '$stylist/color/const/array/color-timbre';
import { COLOR_SCORE_SAMPLE } from '$stylist/color/const/value/color-score-sample';
import type { RecipeColorComposer } from '$stylist/color/interface/recipe/color-composer';
import type { ContractStory } from '$stylist/html/interface/contract/story';

export default {
	component: StoryComponent,
	title: 'ColorComposer',
	description: 'Compose colour music from a verse or on the keyboard, see it and hear it.',
	args: { text: 'Белый снег идёт с утрА, засыпАет гОрод.', tempo: 120 },
	controls: {
		text: { type: 'text' },
		notation: { type: 'text' },
		tempo: { type: 'range', min: 40, max: 240, step: 5 },
		key: { type: 'select', options: ['', ...TOKEN_COLOR_KEY] },
		view: { type: 'select', options: TOKEN_COLOR_MELODY_VIEW },
		author: { type: 'select', options: TOKEN_COLOR_NOTE_AUTHOR },
		timbre: { type: 'select', options: TOKEN_COLOR_TIMBRE }
	},
	presets: {
		scale: { notation: 'C4 D4 E4 F4 G4 A4 B4 C5:2', key: 'c' },
		chords: { notation: 'C4+E4+G4:2 F4+A4+C5:2 G4+B4+D5:2 C4+E4+G4+C5:4', key: 'c' },
		bars: { notation: '3/4 C4:2 E4 | (G4 F4:0.5 E4:0.5) D4 | C4:3', view: 'signs' },
		voices: { notation: COLOR_SCORE_SAMPLE },
		orchestra: {
			notation: COLOR_SCORE_SAMPLE,
			instruments: [['strings', 'flute'], ['choir'], ['brass']]
		},
		staff: { notation: 'C4~p E4 G4 C5:2~ff', view: 'staff' }
	}
} satisfies ContractStory<RecipeColorComposer>;
