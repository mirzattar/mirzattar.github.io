import { type Theme } from "@fluentui/react-components"
import { create } from "zustand"
import { persist } from "zustand/middleware"
import { DarkTheme, getPreferenceTheme, LightTheme, ThemeBindings, type ThemeKey } from "../themes"

interface ThemeState {
	theme: Theme
	toggleTheme: () => void
	setTheme: (theme: ThemeKey) => void
}

const STORE_KEY = 'theme-store' as const

export const useTheme = create<ThemeState>()(
	persist(
		set => ({
			theme: getPreferenceTheme(),
			toggleTheme: () => set(state => {
				return { theme: state.theme === LightTheme ? DarkTheme : LightTheme }
			}),
			setTheme: (theme) => set(() => {
				return { theme: ThemeBindings[ theme ] }
			})
		}),
		{
			name: STORE_KEY,
			partialize: state => ({
				theme: state.theme
			})
		}
	)
)

if (typeof window !== 'undefined' && !localStorage.getItem(STORE_KEY)) useTheme.setState(useTheme.getState())
