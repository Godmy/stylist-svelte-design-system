import StoryComponent from '$stylist/color/component/molecule/color-staff/index.svelte';
import { COLOR_SCORE_SAMPLE } from '$stylist/color/const/value/color-score-sample';
import { COLOR_WORK } from '$stylist/color/const/record/color-work';
import { transformNotationToMelody } from '$stylist/color/function/transform/notation-to-melody';
import type { RecipeColorStaff } from '$stylist/color/interface/recipe/color-staff';
import type { ContractStory } from '$stylist/html/interface/contract/story';

export default {
	component: StoryComponent,
	title: 'ColorStaff',
	description: 'Staff with a coloured band for every semitone; a black column is a rest.',
	args: {
		notes: transformNotationToMelody(COLOR_WORK['ave-maria'].notation ?? '').notes,
		metre: { count: 4, unit: 4 }
	},
	controls: { active: { type: 'number', min: 0, max: 5 } },
	presets: {
		voices: {
			notes: transformNotationToMelody(COLOR_SCORE_SAMPLE).voices[0],
			voices: transformNotationToMelody(COLOR_SCORE_SAMPLE).voices.slice(1),
			metre: { count: 4, unit: 4 }
		},
		blessing: {
			notes: transformNotationToMelody(COLOR_WORK.blessing.notation ?? '').notes,
			metre: { count: 4, unit: 4, upbeat: 3.5 }
		}
	}
} satisfies ContractStory<RecipeColorStaff>;
