import { makeStyles, mergeClasses, tokens } from "@fluentui/react-components"
import { useSideBarExpanded } from "../stores/sideBar"
import { useWidth, Widths } from "../stores/width"
import { STYLE_TOKENS } from "../global"

const useStyles = makeStyles({
	root: {
		backgroundColor: tokens.colorNeutralBackground1,
		minWidth: STYLE_TOKENS.SIDEBAR_OFFSET,
		minHeight: '100vh',
		position: 'fixed',
		borderInlineEndStyle: 'solid',
		borderInlineEndWidth: tokens.strokeWidthThin
	},
	filledBorder: {
		borderInlineEndColor: tokens.colorNeutralStroke1,
	},
	transparentBorder: {
		borderInlineEndColor: tokens.colorTransparentStroke,
	}
})

export default function SideBar() {
	const { sideBarExpanded } = useSideBarExpanded()
	const { width } = useWidth()
	const Styles = useStyles()

	return (
		<nav data-expanded={ sideBarExpanded.toString() } className={ mergeClasses(Styles.root, width === Widths.Unset ? Styles.filledBorder : Styles.transparentBorder) }> Nav</nav >
	)
}
