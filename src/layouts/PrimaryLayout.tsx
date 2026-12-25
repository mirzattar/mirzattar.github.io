import { makeStyles, mergeClasses, shorthands, tokens } from "@fluentui/react-components"
import { useMediaQuery } from "@uidotdev/usehooks"
import { type PropsWithChildren } from "react"
import Footer from "../components/Footer"
import SideBar from "../components/SideBar"
import { STYLE_TOKENS, type ValueOf } from "../global"
import { useContentWidth, Widths } from "../stores/contentWidth"
import { SideBarLocations, useSideBarLocation } from "../stores/sideBar"

const useStyles = makeStyles({
	layout: {
		display: 'flex',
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
		flex: '1',
		marginInlineEnd: '0rem',
	}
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
