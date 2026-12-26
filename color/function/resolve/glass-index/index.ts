/**
 * Refractive index of BK7 glass at a wavelength in nanometres (Cauchy's formula). `spread`
 * exaggerates the difference from the index at 550 nm; 1 is the real glass.
 */
export function resolveGlassIndex(wavelength: number, spread = 1): number {
	const index = (nanometres: number) => 1.5046 + 0.0042 / (nanometres / 1000) ** 2;
	return index(550) + (index(wavelength) - index(550)) * spread;
}
