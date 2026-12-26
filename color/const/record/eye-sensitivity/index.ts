/**
 * Relative luminous efficiency of the eye, `[nanometres, value]`: CIE 1924 photopic V(λ) and
 * CIE 1951 scotopic V′(λ), sampled every 20 nm and at the peaks.
 */
export const EYE_SENSITIVITY: Readonly<
	Record<'photopic' | 'scotopic', readonly (readonly [wavelength: number, value: number])[]>
> = {
	photopic: [
		[380, 0],
		[400, 0.0004],
		[420, 0.004],
		[440, 0.023],
		[460, 0.06],
		[480, 0.139],
		[500, 0.323],
		[520, 0.71],
		[540, 0.954],
		[555, 1],
		[560, 0.995],
		[580, 0.87],
		[600, 0.631],
		[620, 0.381],
		[640, 0.175],
		[660, 0.061],
		[680, 0.017],
		[700, 0.0041]
	],
	scotopic: [
		[380, 0.0006],
		[400, 0.0093],
		[420, 0.0966],
		[440, 0.3281],
		[460, 0.567],
		[480, 0.793],
		[500, 0.982],
		[507, 1],
		[520, 0.935],
		[540, 0.65],
		[560, 0.3288],
		[580, 0.1212],
		[600, 0.0332],
		[620, 0.0074],
		[640, 0.0015],
		[660, 0.0003],
		[680, 0.0001],
		[700, 0]
	]
};
