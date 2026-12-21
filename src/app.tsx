import { FluentProvider, makeStyles, tokens } from "@fluentui/react-components"
import { useTheme } from "./stores/theme"
import { StrictMode, type PropsWithChildren } from "react"

const useStyles = makeStyles({
	root: {
		backgroundColor: tokens.colorNeutralBackground2
	}
})

interface Props extends PropsWithChildren { }

export default function App({ children }: Props) {
	const { theme } = useTheme()
	const Styles = useStyles()

	return (
		<StrictMode>
			<FluentProvider className={ Styles.root } theme={ theme }>
				{ children }
			</FluentProvider>
		</StrictMode>
	)
}
