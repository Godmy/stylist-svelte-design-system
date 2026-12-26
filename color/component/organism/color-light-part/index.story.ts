import StoryComponent from '$stylist/color/component/organism/color-light-part/index.svelte';
import type { RecipeColorLightPart } from '$stylist/color/interface/recipe/color-light-part';
import type { ContractStory } from '$stylist/html/interface/contract/story';

export default {
	component: StoryComponent,
	title: 'ColorLightPart',
	description: 'Part of light in a score: coloured strands by bars that can be played as light.',
	args: {
		strands: ['v16 g8 r4 v12 k4 g16 y4 r8 b8', 'b40 r24 y8 b8'],
		palette: {
			v: '#8266ac',
			g: '#5fbb46',
			r: '#ee1c25',
			k: '#231f20',
			b: '#2aaae1',
			y: '#ffcb06'
		},
		division: 4,
		columns: 10,
		remarks: [
			{ bar: 1, text: { en: 'slowly', ru: 'медленно' } },
			{ bar: 12, text: { en: 'radiantly', ru: 'сияя' } }
		],
		tempo: 30
	},
	controls: { tempo: { type: 'range', min: 5, max: 60, step: 5 } }
} satisfies ContractStory<RecipeColorLightPart>;
