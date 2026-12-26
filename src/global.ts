export type ValuesOf<T extends Record<PropertyKey, unknown>> = T[keyof T]

export const STYLE_TOKENS = {
	MIN_BREAKPOINT: '100ch',
	SIDEBAR_OFFSET: '4rem'
} as const

export const DOCUMENT_TITLE = "mirzattar" as const

export type DocumentTitleFormat = `${string} - ${typeof DOCUMENT_TITLE}`

export function formatTitle(part: string): DocumentTitleFormat {
	return `${part} - ${DOCUMENT_TITLE}`
}
