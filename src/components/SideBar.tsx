import { Divider, makeResetStyles, makeStyles, mergeClasses, tokens } from "@fluentui/react-components"
import { ArrowFitFilled, ArrowFitInFilled, ArrowFlowDiagonalUpRightFilled, ArrowStepInDiagonalDownLeftFilled, WeatherMoonFilled, WeatherSunnyFilled } from "@fluentui/react-icons"
import { STYLE_TOKENS } from "../global"
import { useIsPortrait } from "../hooks/useIsPortrait"
import { useContentWidth, Widths } from "../stores/contentWidth"
import { isSideBarInline, SideBarLocations, useSideBarExpanded, useSideBarLocation } from "../stores/sideBar"
import { ThemeBindings, useTheme } from "../stores/theme"
import { SquareButton } from "./SquareButton"

const useRootStyles = makeResetStyles({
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
})

const useStyles = makeStyles({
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
	const rootClassName = useRootStyles()
	const styles = useStyles()
	const isPortrait = useIsPortrait()

	const isHorizontal = isPortrait || sideBarLocation === SideBarLocations.Top

	return (
		<nav
			data-expanded={ sideBarExpanded.toString() }
			data-location={ sideBarLocation }
			className={ mergeClasses(rootClassName, styles.filledBorder,
				isHorizontal
					? styles.blockPosition
					: isSideBarInline(sideBarLocation) && styles.inlinePosition) }
		>
			<Divider
				className={ isHorizontal ? styles.divHorizontal : styles.divVertical }
				vertical={ isHorizontal }
			/>
			<SquareButton
				className={ styles.toggleBtn }
				onClick={ toggleTheme }>
				{
					theme === ThemeBindings.light
						? <WeatherSunnyFilled fontSize={ IconSize } />
						: <WeatherMoonFilled fontSize={ IconSize } />
				}
			</SquareButton>
			{ !isPortrait && <>
				<SquareButton
					className={ styles.toggleBtn }
					onClick={ toggleWidth }>
					{
						width === Widths.Constrained
							? <ArrowFitFilled fontSize={ IconSize } />
							: <ArrowFitInFilled fontSize={ IconSize } />
					}
				</SquareButton>
				<SquareButton className={ styles.toggleBtn } onClick={ () => setSideBarLocation(sideBarLocation === "left" ? "top" : "left") }>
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
