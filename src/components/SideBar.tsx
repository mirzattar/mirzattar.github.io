import { Divider, makeStyles, mergeClasses, tokens } from "@fluentui/react-components"
import { ArrowFitFilled, ArrowFitInFilled, ArrowFlowDiagonalUpRightFilled, ArrowStepInDiagonalDownLeftFilled, WeatherMoonFilled, WeatherSunnyFilled } from "@fluentui/react-icons"
import { useMediaQuery } from "@uidotdev/usehooks"
import { STYLE_TOKENS } from "../global"
import { useContentWidth, Widths } from "../stores/contentWidth"
import { isSideBarInline, SideBarLocations, useSideBarExpanded, useSideBarLocation } from "../stores/sideBar"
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
		paddingBlock: tokens.spacingVerticalM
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
		maxHeight: STYLE_TOKENS.SIDEBAR_OFFSET,
		minWidth: '100%',
		flexDirection: 'row',
		paddingInline: tokens.spacingHorizontalM,
		borderBlockEndColor: tokens.colorNeutralStroke4,
		borderBlockEndWidth: tokens.strokeWidthThin,
		borderBlockEndStyle: 'solid',
	},
	toggleBtn: {
		width: '2rem'
	},
	divVertical: {
		maxHeight: 'fit-content',
		maxWidth: tokens.spacingHorizontalXL,
	},
	divHorizontal: {
		maxHeight: tokens.spacingVerticalXL,
		maxWidth: 'fit-content',
	},
})

const IconSize = 24

export default function SideBar() {
	const { sideBarExpanded } = useSideBarExpanded()
	const { sideBarLocation, setSideBarLocation } = useSideBarLocation()
	const { toggleTheme, theme } = useTheme()
	const { toggleWidth, contentWidth: width } = useContentWidth()
	const Styles = useStyles()
	const isPortrait = useMediaQuery("(orientation: portrait)")

	const isHorizontal = isPortrait || sideBarLocation === SideBarLocations.Top

	return (
		<nav
			data-expanded={ sideBarExpanded.toString() }
			data-location={ sideBarLocation }
			className={ mergeClasses(Styles.root, Styles.filledBorder,
				isHorizontal
					? Styles.blockPosition
					: isSideBarInline(sideBarLocation) && Styles.inlinePosition) }
		>
			<Divider
				className={ isHorizontal ? Styles.divHorizontal : Styles.divVertical }
				vertical={ isHorizontal }
			/>
			<SquareButton
				className={ Styles.toggleBtn }
				onClick={ toggleTheme }>
				{
					theme === ThemeBindings.light
						? <WeatherSunnyFilled fontSize={ IconSize } />
						: <WeatherMoonFilled fontSize={ IconSize } />
				}
			</SquareButton>
			{ !isPortrait && <>
				<SquareButton
					className={ Styles.toggleBtn }
					onClick={ toggleWidth }>
					{
						width === Widths.Constrained
							? <ArrowFitFilled fontSize={ IconSize } />
							: <ArrowFitInFilled fontSize={ IconSize } />
					}
				</SquareButton>
				<SquareButton className={ Styles.toggleBtn } onClick={ () => setSideBarLocation(sideBarLocation === "left" ? "top" : "left") }>
					{
						(sideBarLocation === "left" || sideBarLocation === "right")
							? <ArrowFlowDiagonalUpRightFilled fontSize={ IconSize } />
							: <ArrowStepInDiagonalDownLeftFilled fontSize={ IconSize } />
					}
				</SquareButton>
			</> }
		</nav >
	)
}
