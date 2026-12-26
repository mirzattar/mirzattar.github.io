import { makeResetStyles, makeStyles, mergeClasses, shorthands, tokens } from "@fluentui/react-components"
import { type PropsWithChildren } from "react"
import Footer from "../components/Footer"
import SideBar from "../components/SideBar"
import { STYLE_TOKENS } from "../global"
import { useIsPortrait } from "../hooks/useIsPortrait"
import { useContentWidth, ContentWidths, type ContentWidthsValues } from "../stores/contentWidth"
import { SideBarLocations, useSideBarState, type SideBarLocationsValues } from "../stores/sideBar"

const useLayoutStyles = makeResetStyles({
	display: 'flex',
	flexDirection: 'column'
})

const useContentStyles = makeResetStyles({
	display: 'flex',
	minHeight: '100vh'
})

const useMainStyles = makeResetStyles({
	padding: '3rem',
	backgroundColor: tokens.colorNeutralBackground2,
	...shorthands.borderColor(tokens.colorNeutralStroke4),
})

const useStyles = makeStyles({
	inlineSidebarOffset: {
		marginInlineStart: STYLE_TOKENS.SIDEBAR_OFFSET,
	},
	blockSidebarOffset: {
		marginInline: '0',
		marginBlockStart: STYLE_TOKENS.SIDEBAR_OFFSET
	},
	mainConstrainedWidth: {
		marginInlineStart: 'auto',
		marginInlineEnd: 'auto',
		borderInlineStyle: 'solid',
		borderInlineWidth: tokens.strokeWidthThin,
		maxWidth: ContentWidths.Constrained
	},
	mainUnconstrainedWidth: {
		flex: '1',
		marginInlineEnd: '0rem',
	}
})

interface Props extends PropsWithChildren {
	defaultSideBarLocation?: SideBarLocationsValues
	forceSideBarLocation?: boolean
	defaultContentWidth?: ContentWidthsValues
	forceContentWidth?: boolean
}

export default function PrimaryLayout({
	children,
	defaultContentWidth,
	defaultSideBarLocation,
	forceContentWidth,
	forceSideBarLocation
}: Props) {
	const { contentWidth } = useContentWidth()
	const { sideBarLocation } = useSideBarState()
	const contentClassName = useContentStyles()
	const isPortrait = useIsPortrait()
	const layoutClassName = useLayoutStyles()
	const mainClassName = useMainStyles()
	const styles = useStyles()

	function sideBarClasses() {
		const effectiveContentWidth = forceContentWidth
			? defaultContentWidth ?? contentWidth
			: contentWidth
		const effectiveSideBarLocation = forceSideBarLocation
			? defaultSideBarLocation ?? sideBarLocation
			: sideBarLocation

		if (isPortrait) {
			return [ styles.blockSidebarOffset, styles.mainUnconstrainedWidth ]
		}

		return [
			effectiveSideBarLocation === SideBarLocations.Top
				? styles.blockSidebarOffset
				: styles.inlineSidebarOffset,
			effectiveContentWidth === ContentWidths.Constrained
				? styles.mainConstrainedWidth
				: styles.mainUnconstrainedWidth
		]
	}

	return (
		<div id="layout" className={ layoutClassName }>
			<div id="content" className={ contentClassName }>
				<SideBar />
				<main
					id="main"
					className={ mergeClasses(
						mainClassName,
						...sideBarClasses()
					) }>{ children }</main>
			</div>
			<Footer />
		</div>
	)
}
