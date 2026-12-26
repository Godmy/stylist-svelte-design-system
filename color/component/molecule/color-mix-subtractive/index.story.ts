import StoryComponent from '$stylist/color/component/molecule/color-mix-subtractive/index.svelte';
import type { RecipeColorMixSubtractive } from '$stylist/color/interface/recipe/color-mix-subtractive';
import type { ContractStory } from '$stylist/html/interface/contract/story';

export default {
	component: StoryComponent,
	title: 'ColorMixSubtractive',
	description: 'Three transparent paints overlap on white paper: every layer takes light away.',
	args: { colors: ['#00aeef', '#ec008c', '#fff200'] },
	controls: { colors: { type: 'json', example: ['#00aeef', '#ec008c', '#fff200'] } },
	presets: { ideal: { colors: ['#00ffff', '#ff00ff', '#ffff00'] } }
} satisfies ContractStory<RecipeColorMixSubtractive>;
