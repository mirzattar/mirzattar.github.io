import { makeStyles, mergeClasses, tokens } from "@fluentui/react-components"
import { STYLE_TOKENS, type ValueOf } from "../global"
import SideBar from "../components/SideBar"
import { SideBarLocations, useSideBarLocation, type SideBarLocationsValues } from "../stores/sideBar"
import type { PropsWithChildren } from "react"
import Footer from "../components/Footer"
import { useContentWidth, Widths } from "../stores/contentWidth"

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
		marginInlineStart: 'auto',
		marginInlineEnd: 'auto',
		padding: '3rem',
		backgroundColor: tokens.colorNeutralBackground1,
		boxShadow: tokens.shadow4,
		borderBlockEndColor: tokens.colorNeutralStroke4,
		borderBlockEndStyle: 'solid',
		borderBlockEndWidth: tokens.strokeWidthThin,
	},
	mainConstrainedWidth: {
		maxWidth: Widths.Constrained
	},
	mainUnconstrainedWidth: {
		// maxWidth: 'max-content',
		flex: '1',
		marginInlineStart: STYLE_TOKENS.SIDEBAR_OFFSET,
		marginInlineEnd: '0rem',
	},
	leftSidebar: {
		flexDirection: 'row'
	},
	topSidebar: {
		flexDirection: 'column'
	},
	rightSidebar: {
		flexDirection: 'row-reverse'
	},
	// bottomSidebar: {
	// 	flexDirection: 'column-reverse'
	// },
})

interface Props extends PropsWithChildren {
	defaultSideBarLocation?: ValueOf<typeof SideBarLocations>
}

export default function PrimaryLayout(props: Props) {
	const Styles = useStyles()
	let { sideBarLocation } = useSideBarLocation()
	sideBarLocation = props.defaultSideBarLocation ?? sideBarLocation
	const { width } = useContentWidth()

	const sideBarLocationEnum: Record<SideBarLocationsValues, string> = {
		'left': Styles.leftSidebar,
		'top': Styles.topSidebar,
		'right': Styles.rightSidebar
	} as const

	return (
		<div id="layout" className={ Styles.layout }>
			<div id="content" className={ mergeClasses(sideBarLocationEnum[ sideBarLocation ], Styles.content) }>
				<SideBar />
				<main id="main" className={ mergeClasses(Styles.main, width === Widths.Constrained ? Styles.mainConstrainedWidth : Styles.mainUnconstrainedWidth) }>{ props.children }</main>
			</div>
			<Footer />
		</div>
	)
}
