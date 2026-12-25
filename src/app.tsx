import { FluentProvider, makeResetStyles, tokens } from "@fluentui/react-components"
import { StrictMode, type PropsWithChildren } from "react"
import { useTheme } from "./stores/theme"

const useRootStyles = makeResetStyles({
	backgroundColor: tokens.colorNeutralBackground1
})

export default function App({ children }: PropsWithChildren) {
	const { theme } = useTheme()
	const rootClassName = useRootStyles()

	return (
		<StrictMode>
			<FluentProvider className={ rootClassName } theme={ theme }>
				{ children }
			</FluentProvider>
		</StrictMode>
	)
}

console.debug("Core app module initiated.")
