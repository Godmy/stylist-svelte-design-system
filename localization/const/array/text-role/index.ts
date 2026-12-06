/**
 * Kinds of component text, the `role` of every catalog key: where the text shows and how a
 * translator treats it. `label` captions a control; `aria-label` is an accessible name that is
 * not shown (also `alt`); `placeholder` sits in an empty field; `hint` is help or a tooltip;
 * `title` heads a section; `action` is a command on a button or link; `value` names an option,
 * a state or a unit; `status` reports progress, counts or results; `empty` replaces missing
 * data; `error` explains a failure; `content` is any other prose.
 */
export const TOKEN_TEXT_ROLE = [
	'label',
	'aria-label',
	'placeholder',
	'hint',
	'title',
	'action',
	'value',
	'status',
	'empty',
	'error',
	'content'
] as const;
