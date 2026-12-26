import { create } from "zustand"
import { persist } from "zustand/middleware"
import { getPreferenceThemeKey, type ThemeKey } from "../themes"

interface ThemeState {
	themeKey: ThemeKey
	toggleTheme: () => void
	setTheme: (theme: ThemeKey) => void
}

const STORE_KEY = 'theme-store' as const

export const useTheme = create<ThemeState>()(
	persist(
		set => ({
			themeKey: getPreferenceThemeKey(),
			toggleTheme: () => set(state => ({ themeKey: state.themeKey === 'light' ? 'dark' : 'light' })),
			setTheme: (themeKey) => set(() => ({ themeKey }))
		}),
		{
			name: STORE_KEY,
			partialize: state => ({ themeKey: state.themeKey }),
		}
	)
)

if (!localStorage.getItem(STORE_KEY)) useTheme.setState(useTheme.getState())
