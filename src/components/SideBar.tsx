import { Divider, makeStyles, mergeClasses, tokens } from "@fluentui/react-components"
import { ArrowFitFilled, ArrowFitInFilled, WeatherMoonFilled, WeatherSunnyFilled } from "@fluentui/react-icons"
import { STYLE_TOKENS } from "../global"
import { useContentWidth, Widths } from "../stores/contentWidth"
import { isSideBarInline, useSideBarExpanded, useSideBarLocation } from "../stores/sideBar"
import { ThemeBindings, useTheme } from "../stores/theme"
import { SquareButton } from "./SquareButton"

const useStyles = makeStyles({
	root: {
		backgroundColor: tokens.colorNeutralBackground1,
		left: 0,
		top: 0,
		position: 'fixed',
		borderInlineEndStyle: 'solid',
		borderInlineEndWidth: tokens.strokeWidthThin,
		display: 'flex',
		flexDirection: 'column',
		justifyContent: 'flex-end',
		alignItems: 'center',
		gap: '1rem',
		paddingBlock: '1rem'
	},
	filledBorder: {
		borderInlineEndColor: tokens.colorNeutralStroke4,
	},
	transparentBorder: {
		borderInlineEndColor: tokens.colorTransparentStroke,
	},
	inlinePosition: {
		minHeight: '100vh',
		minWidth: STYLE_TOKENS.SIDEBAR_OFFSET,
	},
	blockPosition: {
		minHeight: STYLE_TOKENS.SIDEBAR_OFFSET,
		minWidth: '100vw'
	},
	toggleBtn: {
		width: '2rem'
	},
	sectionDiv: {
		maxHeight: 'fit-content',
		maxWidth: '75%',
		// marginInline: 'auto'
	}
})

const IconSize = 24

export default function SideBar() {
	const { sideBarExpanded } = useSideBarExpanded()
	const { sideBarLocation } = useSideBarLocation()
	const { toggleTheme, theme } = useTheme()
	const { toggleWidth, width } = useContentWidth()
	const Styles = useStyles()

	return (
		<nav data-expanded={ sideBarExpanded.toString() } data-location={ sideBarLocation } className={ mergeClasses(Styles.root, Styles.filledBorder, isSideBarInline(sideBarLocation) ? Styles.inlinePosition : Styles.blockPosition) }>
			<Divider className={ Styles.sectionDiv } />
			<SquareButton className={ Styles.toggleBtn } onClick={ toggleTheme }>
				{ theme === ThemeBindings.light
					? <WeatherSunnyFilled fontSize={ IconSize } />
					: <WeatherMoonFilled fontSize={ IconSize } /> }
			</SquareButton>
			<SquareButton className={ Styles.toggleBtn } onClick={ toggleWidth }>
				{ width === Widths.Constrained
					? <ArrowFitFilled fontSize={ IconSize } />
					: <ArrowFitInFilled fontSize={ IconSize } /> }
			</SquareButton>
			<SquareButton className={ Styles.toggleBtn }>L</SquareButton>
		</nav >
	)
}
