/**
 * Loads the JSON answer of a component `src`: `GET` with `accept: application/json`, throws
 * `"<status> <statusText>"` on a failed answer and `message` when `check` rejects the body.
 * Pass the `AbortSignal` of the `$effect` that reads `src`, so a stale answer never lands.
 */
export async function asyncGetJsonSource<T>(
	src: string,
	options: {
		signal?: AbortSignal;
		check?: (body: unknown) => body is T;
		message?: string;
		fetch?: typeof fetch;
	} = {}
): Promise<T> {
	const request = options.fetch ?? fetch;
	const response = await request(src, {
		signal: options.signal,
		headers: { accept: 'application/json' }
	});
	if (!response.ok) throw new Error(`${response.status} ${response.statusText}`.trim());
	const body: unknown = await response.json();
	if (options.check && !options.check(body))
		throw new Error(options.message ?? 'Unexpected answer shape');
	return body as T;
}
