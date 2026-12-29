import StoryComponent from '$stylist/color/component/molecule/color-spiral/index.svelte';
import { COLOR_SCORE_SAMPLE } from '$stylist/color/const/value/color-score-sample';
import { transformNotationToMelody } from '$stylist/color/function/transform/notation-to-melody';
import { COLOR_WORK } from '$stylist/color/const/record/color-work';
import { transformTextToMelody } from '$stylist/color/function/transform/text-to-melody';
import type { RecipeColorSpiral } from '$stylist/color/interface/recipe/color-spiral';
import type { ContractStory } from '$stylist/html/interface/contract/story';

export default {
	component: StoryComponent,
	title: 'ColorSpiral',
	description: 'Colour melody wound into a spiral from the centre, as in frame 71.',
	args: { notes: transformTextToMelody(COLOR_WORK.mayakovsky.text ?? '') },
	presets: {
		voices: {
			notes: transformNotationToMelody(COLOR_SCORE_SAMPLE).voices[0],
			voices: transformNotationToMelody(COLOR_SCORE_SAMPLE).voices.slice(1),
			metre: { count: 4, unit: 4 }
		}
	},
	controls: { active: { type: 'number', min: 0, max: 30 } }
} satisfies ContractStory<RecipeColorSpiral>;
