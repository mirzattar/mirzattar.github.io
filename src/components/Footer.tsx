import { Body1, makeStyles, mergeClasses, tokens } from "@fluentui/react-components"
import { STYLE_TOKENS } from "../global"
import { useContentWidth } from "../stores/contentWidth"
import { useMediaQuery } from "@uidotdev/usehooks"
import { SideBarLocations, useSideBarLocation } from "../stores/sideBar"

const useStyles = makeStyles({
	root: {
		display: 'flex',
		alignItems: 'center',
		justifyContent: 'center',
		backgroundColor: tokens.colorNeutralBackground1,
		// minHeight: '15vh',
		paddingInline: tokens.spacingHorizontalXXXL,
		minHeight: STYLE_TOKENS.SIDEBAR_OFFSET,
		borderBlockStartStyle: 'solid',
		borderBlockStartColor: tokens.colorNeutralStroke4,
		borderBlockStartWidth: tokens.strokeWidthThin,
	},
	inlineSidebarOffset: {
		marginInlineStart: STYLE_TOKENS.SIDEBAR_OFFSET,
	}
})

export default function Footer() {
	const Styles = useStyles()
	const isPortrait = useMediaQuery("(orientation: portrait)")
	const { sideBarLocation } = useSideBarLocation()

	return <footer id="footer" className={ mergeClasses(Styles.root, !(isPortrait || sideBarLocation === SideBarLocations.Top) && Styles.inlineSidebarOffset) }>
		<Body1 as="span" block><b>mirzattar</b> - Konten dilisensikan di bawah
			CC-BY-SA 4.0</Body1>

	</footer>
}
