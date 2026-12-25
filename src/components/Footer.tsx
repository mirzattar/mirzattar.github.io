import { Body1, makeResetStyles, makeStyles, mergeClasses, tokens } from "@fluentui/react-components"
import { STYLE_TOKENS } from "../global"
import { useIsPortrait } from "../hooks/useIsPortrait"
import { SideBarLocations, useSideBarLocation } from "../stores/sideBar"

const useRootStyles = makeResetStyles({
	display: 'flex',
	alignItems: 'center',
	justifyContent: 'center',
	backgroundColor: tokens.colorNeutralBackground1,
	paddingInline: tokens.spacingHorizontalXXXL,
	minHeight: STYLE_TOKENS.SIDEBAR_OFFSET,
	borderBlockStartStyle: 'solid',
	borderBlockStartColor: tokens.colorNeutralStroke4,
	borderBlockStartWidth: tokens.strokeWidthThin,
})

const useStyles = makeStyles({
	inlineSidebarOffset: {
		marginInlineStart: STYLE_TOKENS.SIDEBAR_OFFSET,
	}
})

export default function Footer() {
	const rootClassName = useRootStyles()
	const styles = useStyles()
	const isPortrait = useIsPortrait()
	const { sideBarLocation } = useSideBarLocation()

	return <footer id="footer" className={ mergeClasses(rootClassName, !(isPortrait || sideBarLocation === SideBarLocations.Top) && styles.inlineSidebarOffset) }>
		<Body1 as="span" block><b>mirzattar</b> - Konten dilisensikan di bawah
			CC-BY-SA 4.0</Body1>

	</footer>
}
