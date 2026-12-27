import StoryComponent from '$stylist/color/component/molecule/color-scale/index.svelte';
import { TOKEN_COLOR_SCRIPT } from '$stylist/color/const/array/color-script';
import type { RecipeColorScale } from '$stylist/color/interface/recipe/color-scale';
import type { ContractStory } from '$stylist/html/interface/contract/story';

export default {
	component: StoryComponent,
	title: 'ColorScale',
	description:
		'Twelve-step colour scale of Florian Yuryev: colour, hatching, sign, wavelength, note and vowel.',
	args: { layers: ['name', 'hatch', 'sign', 'wavelength', 'note', 'vowel'], achromatic: false },
	controls: {
		layers: { type: 'json', example: ['name', 'wavelength'] },
		achromatic: { type: 'boolean' },
		script: { type: 'select', options: TOKEN_COLOR_SCRIPT }
	},
	presets: {
		simple: { layers: ['name', 'wavelength'] },
		music: { layers: ['name', 'note'], achromatic: true },
		writing: { layers: ['name', 'vowel'] }
	}
} satisfies ContractStory<RecipeColorScale>;
