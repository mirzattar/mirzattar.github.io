import { makeStyles, mergeClasses, shorthands, tokens } from "@fluentui/react-components"
import { STYLE_TOKENS, type ValueOf } from "../global"
import SideBar from "../components/SideBar"
import { SideBarLocations, useSideBarLocation, type SideBarLocationsValues } from "../stores/sideBar"
import { useEffect, type PropsWithChildren } from "react"
import Footer from "../components/Footer"
import { useContentWidth, Widths } from "../stores/contentWidth"
import { useMediaQuery } from "@uidotdev/usehooks"

const useStyles = makeStyles({
	layout: {
		display: 'flex',
		// minHeight: '100vh',
		flexDirection: 'column'
	},
	content: {
		display: 'flex',
		minHeight: '100vh'
	},
	main: {
		padding: '3rem',
		backgroundColor: tokens.colorNeutralBackground2,
		...shorthands.borderColor(tokens.colorNeutralStroke4),
	},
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
		maxWidth: Widths.Constrained
	},
	mainUnconstrainedWidth: {
		// maxWidth: 'max-content',
		flex: '1',
		marginInlineEnd: '0rem',
	}
	// bottomSidebar: {
	// 	flexDirection: 'column-reverse'
	// },
})

interface Props extends PropsWithChildren {
	defaultSideBarLocation?: ValueOf<typeof SideBarLocations>
}

export default function PrimaryLayout(props: Props) {
	const Styles = useStyles()
	const { contentWidth } = useContentWidth()
	const isPortrait = useMediaQuery("(orientation: portrait)")
	const { sideBarLocation } = useSideBarLocation()

	function sideBarClasses() {
		let outs = []
		if (contentWidth === Widths.Unset && !isPortrait && sideBarLocation !== SideBarLocations.Top) outs.push(Styles.inlineSidebarOffset)
		if (isPortrait || sideBarLocation === SideBarLocations.Top) outs.push(Styles.blockSidebarOffset, Styles.mainUnconstrainedWidth)
		if (contentWidth === Widths.Constrained && !isPortrait) outs.push(Styles.mainConstrainedWidth)
		if (contentWidth === Widths.Unset) outs.push(Styles.mainUnconstrainedWidth)
		return outs
	}

	return (
		<div id="layout" className={ Styles.layout }>
			<div id="content" className={ Styles.content }>
				<SideBar />
				<main
					id="main"
					className={ mergeClasses(
						Styles.main,
						...sideBarClasses(),
						isPortrait && Styles.blockSidebarOffset
					) }>{ props.children }</main>
			</div>
			<Footer />
		</div>
	)
}
