import { create } from "zustand"
import { persist } from "zustand/middleware"
import type { ValuesOf } from "../global"

export const SideBarLocations = {
	Left: "left",
	Top: "top",
	Right: "right",
} as const

const STORE_KEY = 'sidebar-store' as const

interface SideBarState {
	sideBarLocation: SideBarLocationsValues
	setSideBarLocation: (location: SideBarLocationsValues) => void
	// ===========================================
	sideBarExpanded: boolean
	toggleSideBarExpanded: () => void
	setSideBarExpanded: (expanded: boolean) => void
}

export function isSideBarInline(loc: SideBarLocationsValues): boolean {
	return (loc === SideBarLocations.Right) || (loc === SideBarLocations.Left)
}

export function isSideBarBlock(loc: SideBarLocationsValues): boolean {
	return (loc === SideBarLocations.Top)
}

export const useSideBarState = create<SideBarState>()(
	persist(
		set => ({
			sideBarLocation: SideBarLocations.Left,
			setSideBarLocation: (location) => {
				console.debug(`Setting sidebar location to ${ location }`)
				set({ sideBarLocation: location })
			},

			sideBarExpanded: false,
			toggleSideBarExpanded: () => set(state => {
				const newExpansionState = !state.sideBarExpanded
				console.debug(`Toggling sidebar to ${ newExpansionState }`)
				return { sideBarExpanded: newExpansionState }
			}),
			setSideBarExpanded: (expanded) => {
				console.debug(`Setting sidebar expansion to ${ expanded }`)
				set({ sideBarExpanded: expanded })
			}
		}),
		{
			name: STORE_KEY,
			partialize: state => ({
				sideBarLocation: state.sideBarLocation,
				sideBarExpanded: state.sideBarExpanded
			})
		}
	)
)

export type SideBarLocationsValues = ValuesOf<typeof SideBarLocations>

if (!localStorage.getItem(STORE_KEY)) useSideBarState.setState(useSideBarState.getState())
