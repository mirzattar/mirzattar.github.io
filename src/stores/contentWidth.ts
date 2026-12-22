import { create } from "zustand"
import { STYLE_TOKENS, type ValueOf } from "../global"

export const Widths = {
	Constrained: STYLE_TOKENS.MIN_BREAKPOINT,
	Unset: 'max-content'
} as const

export type WidthsValues = ValueOf<typeof Widths>

interface WidthState {
	width: WidthsValues
	setWidth: (width: keyof typeof Widths) => void
	toggleWidth: () => void
}

export const useContentWidth = create<WidthState>(set => ({
	width: Widths.Constrained,
	setWidth: (width) => set(({ width: Widths[ width ] })),
	toggleWidth: () => set(state => ({ width: state.width === Widths.Constrained ? Widths.Unset : Widths.Constrained }))
}))
