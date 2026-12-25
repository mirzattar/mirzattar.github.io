export type ValuesOf<T extends Record<PropertyKey, unknown>> = T[keyof T]

export const STYLE_TOKENS = {
	MIN_BREAKPOINT: '100ch',
	SIDEBAR_OFFSET: '4rem'
} as const
