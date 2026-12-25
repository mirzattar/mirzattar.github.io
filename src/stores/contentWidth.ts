import { create } from "zustand"
import { STYLE_TOKENS, type ValuesOf } from "../global"

export const Widths = {
	Constrained: STYLE_TOKENS.MIN_BREAKPOINT,
	Unset: 'max-content'
} as const

export type WidthsValues = ValuesOf<typeof Widths>

interface WidthState {
	contentWidth: WidthsValues
	setWidth: (width: keyof typeof Widths) => void
	toggleWidth: () => void
}

export const useContentWidth = create<WidthState>(set => ({
	contentWidth: Widths.Constrained,
	setWidth: (width) => set(({ contentWidth: Widths[ width ] })),
	toggleWidth: () => set(state => ({ contentWidth: state.contentWidth === Widths.Constrained ? Widths.Unset : Widths.Constrained }))
}))
