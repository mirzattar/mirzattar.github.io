import { create } from "zustand"
import type { ValueOf } from "../global"

export const SideBarLocations = {
	Left: "left",
	Top: "top",
	Right: "right",
	// Bottom: "bottom",
} as const

export type SideBarLocationsValues = ValueOf<typeof SideBarLocations>

interface SideBarLocationState {
	sideBarLocation: SideBarLocationsValues
	setSideBarLocation: (location: keyof typeof SideBarLocations) => void
}

export const useSideBarLocation = create<SideBarLocationState>(set => ({
	sideBarLocation: SideBarLocations.Left,
	setSideBarLocation: (location) => set({ sideBarLocation: SideBarLocations[ location ] })
}))

// ===============================================

interface SideBarExpandedState {
	sideBarExpanded: boolean
	toggleSideBarExpanded: () => void
	setSideBarExpanded: (expanded: boolean) => void
}

export const useSideBarExpanded = create<SideBarExpandedState>(set => ({
	sideBarExpanded: false,
	toggleSideBarExpanded: () => set(state => ({ sideBarExpanded: !state.sideBarExpanded })),
	setSideBarExpanded: (expanded) => set({ sideBarExpanded: expanded })
}))
