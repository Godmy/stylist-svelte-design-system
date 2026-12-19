/** Portable translation rows consumed from a reviewed seed or a database export. */
export type TranslationTables = {
	locale: readonly { code: string; fallback: string | null; enabled: number }[];
	node: readonly {
		id: string;
		kind: string;
		source: string | null;
		plural: number;
		removed_at: string | null;
	}[];
	translation: readonly { node_id: string; locale: string; value: string; status: string }[];
};
