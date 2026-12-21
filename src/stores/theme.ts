import { type BrandVariants, type Theme, createDarkTheme, createLightTheme, makeStyles } from "@fluentui/react-components"
import { create } from "zustand"

export const ThemeColors: BrandVariants = {
	10: "#040207",
	20: "#1B122C",
	30: "#271C51",
	40: "#2C2572",
	50: "#293096",
	60: "#1B3DB9",
	70: "#2D4DC1",
	80: "#3D5CC8",
	90: "#4D6CCF",
	100: "#5C7BD5",
	110: "#6C8BDB",
	120: "#7D9AE0",
	130: "#8EAAE5",
	140: "#A0B9EA",
	150: "#B3C8EF",
	160: "#C6D7F3"
} as const

export const fontFamilySerif = "'Source Serif 4 Variable', sans-serif"

export const useSerifStyles = makeStyles({
	font: {
		fontFamily: fontFamilySerif
	}
})

const FontSizes: Partial<Theme> = {
	fontSizeBase100: '12px',
	fontSizeBase200: '14px',
	fontSizeBase300: '16px',
	fontSizeBase400: '18px',
	fontSizeBase500: '22px',
	fontSizeBase600: '26px',

	lineHeightBase100: '16px',
	lineHeightBase200: '20px',
	lineHeightBase300: '24px',
	lineHeightBase400: '26px',
	lineHeightBase500: '30px',
	lineHeightBase600: '34px',

	// ===========================================

	fontSizeHero700: '30px',
	fontSizeHero800: '34px',
	fontSizeHero900: '54px',
	fontSizeHero1000: '70px',

	lineHeightHero700: '38px',
	lineHeightHero800: '42px',
	lineHeightHero900: '54px',
	lineHeightHero1000: '94px',
}

const FontFamilies: Partial<Theme> = {
	fontFamilyBase: "'IBM Plex Sans Variable', -apple-system, BlinkMacSystemFont, sans-serif",
	fontFamilyMonospace: "'Commit Mono', monospace",
}

export const LightTheme: Theme = {
	...createLightTheme(ThemeColors),
	...FontFamilies,
	...FontSizes
}

export const DarkTheme: Theme = {
	...createDarkTheme(ThemeColors),
	...FontFamilies,
	...FontSizes
}

export const ThemeBindings = {
	'light': LightTheme,
	'dark': DarkTheme,
} as const

export type ThemeKey = keyof typeof ThemeBindings

interface ThemeState {
	theme: Theme
	toggleTheme: () => void
	setTheme: (theme: ThemeKey) => void
}

export function setThemeStore(value: ThemeKey) {
	window.localStorage.setItem('theme', value)
}

export function getThemeStore(): ThemeKey {
	return (window.localStorage.getItem('theme') as ThemeKey | null) ?? 'light'
}

export const useTheme = create<ThemeState>(set => ({
	theme: ThemeBindings[ getThemeStore() ],
	toggleTheme: () => set(state => {
		setThemeStore(state.theme === LightTheme ? "dark" : "light")
		return { theme: state.theme === LightTheme ? DarkTheme : LightTheme }
	}),
	setTheme: (theme) => set(() => {
		setThemeStore(theme)
		return { theme: ThemeBindings[ theme ] }
	})
}))
