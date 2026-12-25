import { makeResetStyles, makeStyles, mergeClasses, shorthands, tokens } from "@fluentui/react-components"
import { type PropsWithChildren } from "react"
import Footer from "../components/Footer"
import SideBar from "../components/SideBar"
import { STYLE_TOKENS, type ValuesOf } from "../global"
import { useIsPortrait } from "../hooks/useIsPortrait"
import { useContentWidth, Widths } from "../stores/contentWidth"
import { SideBarLocations, useSideBarLocation } from "../stores/sideBar"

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
		maxWidth: Widths.Constrained
	},
	mainUnconstrainedWidth: {
		flex: '1',
		marginInlineEnd: '0rem',
	}
})

interface Props extends PropsWithChildren {
	defaultSideBarLocation?: ValuesOf<typeof SideBarLocations>
}

export default function PrimaryLayout({ children }: Props) {
	const layoutClassName = useLayoutStyles()
	const contentClassName = useContentStyles()
	const mainClassName = useMainStyles()
	const styles = useStyles()
	const { contentWidth } = useContentWidth()
	const isPortrait = useIsPortrait()
	const { sideBarLocation } = useSideBarLocation()

	function sideBarClasses() {
		let outs = []
		if (contentWidth === Widths.Unset && !isPortrait && sideBarLocation !== SideBarLocations.Top) outs.push(styles.inlineSidebarOffset)
		if (isPortrait || sideBarLocation === SideBarLocations.Top) outs.push(styles.blockSidebarOffset, styles.mainUnconstrainedWidth)
		if (contentWidth === Widths.Constrained && !isPortrait) outs.push(styles.mainConstrainedWidth)
		if (contentWidth === Widths.Unset) outs.push(styles.mainUnconstrainedWidth)
		return outs
	}

	return (
		<div id="layout" className={ layoutClassName }>
			<div id="content" className={ contentClassName }>
				<SideBar />
				<main
					id="main"
					className={ mergeClasses(
						mainClassName,
						...sideBarClasses(),
						isPortrait && styles.blockSidebarOffset
					) }>{ children }</main>
			</div>
			<Footer />
		</div>
	)
}
