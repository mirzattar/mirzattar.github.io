import { create } from "zustand"
import { persist } from "zustand/middleware"
import { STYLE_TOKENS, type ValuesOf } from "../global"

export const ContentWidths = {
	Constrained: STYLE_TOKENS.MIN_BREAKPOINT,
	Unset: 'max-content'
} as const

export type ContentWidthsValues = ValuesOf<typeof ContentWidths>

interface ContentWidthState {
	contentWidth: ContentWidthsValues
	setWidth: (width: keyof typeof ContentWidths) => void
	toggleWidth: () => void
}

const STORE_KEY = 'contentwidth-store' as const

export const useContentWidth = create<ContentWidthState>()(
	persist(
		set => ({
			contentWidth: ContentWidths.Constrained,
			setWidth: (width) => set(({ contentWidth: ContentWidths[ width ] })),
			toggleWidth: () => set(state => ({ contentWidth: state.contentWidth === ContentWidths.Constrained ? ContentWidths.Unset : ContentWidths.Constrained }))
		}),
		{
			name: 'content-width',
			partialize: state => ({ contentWidth: state.contentWidth })
		}
	)
)

if (typeof window !== 'undefined' && !localStorage.getItem(STORE_KEY)) useContentWidth.setState(useContentWidth.getState())
