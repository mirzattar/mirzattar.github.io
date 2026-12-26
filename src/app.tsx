import { FluentProvider, makeResetStyles, makeStaticStyles, tokens } from "@fluentui/react-components"
import { StrictMode, type PropsWithChildren } from "react"
import { useTheme } from "./stores/theme"
import { ThemeBindings } from "./themes"

const useRootStyles = makeResetStyles({
	backgroundColor: tokens.colorNeutralBackground1
})

const useStaticStyles = makeStaticStyles({
	'::selection': {
		backgroundColor: `oklch(from ${ tokens.colorBrandBackground } l c h / 0.5)`,
		// color: tokens.colorNeutralForegroundOnBrand
	},
	'abbr': {
		textUnderlineOffset: tokens.spacingVerticalSNudge
	}
})

export default function App({ children }: PropsWithChildren) {
	const themeKey = useTheme(state => state.themeKey)
	const theme = ThemeBindings[ themeKey ]
	const rootClassName = useRootStyles()
	useStaticStyles()

	return (
		<StrictMode>
			<FluentProvider className={ rootClassName } theme={ theme }>
				{ children }
			</FluentProvider>
		</StrictMode>
	)
}

console.debug("Core app module initiated.")
