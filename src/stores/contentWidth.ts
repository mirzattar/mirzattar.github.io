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
	setContentWidth: (width: keyof typeof ContentWidths) => void
	toggleContentWidth: () => void
}

const STORE_KEY = 'contentwidth-store' as const

export const useContentWidth = create<ContentWidthState>()(
	persist(
		set => ({
			contentWidth: ContentWidths.Constrained,
			setContentWidth: (width) => {
				console.debug(`Setting content width to ${ width }`)
				set(({ contentWidth: ContentWidths[ width ] }))
			},
			toggleContentWidth: () => set(state => {
				const newWidth = state.contentWidth === ContentWidths.Constrained ? ContentWidths.Unset : ContentWidths.Constrained
				console.debug(`Toggling content width to ${ newWidth }`)
				return { contentWidth: newWidth }
			})
		}),
		{
			name: 'content-width',
			partialize: state => ({ contentWidth: state.contentWidth })
		}
	)
)

if (!localStorage.getItem(STORE_KEY)) useContentWidth.setState(useContentWidth.getState())
