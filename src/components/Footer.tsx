import { makeStyles, mergeClasses, shorthands, tokens } from "@fluentui/react-components"
import { STYLE_TOKENS } from "../global"
import { useWidth, Widths } from "../stores/width"

const useStyles = makeStyles({
	root: {
		backgroundColor: tokens.colorNeutralBackground1,
		// minHeight: '15vh',
		marginInlineStart: STYLE_TOKENS.SIDEBAR_OFFSET,
		padding: '3rem',
		borderInlineStartStyle: 'solid',
		...shorthands.borderWidth(tokens.strokeWidthThin),
	},
	filledInlineBorder: {
		borderInlineStartColor: tokens.colorNeutralStroke1,
	},
	transparentInlineBorder: {
		borderInlineStartColor: tokens.colorTransparentStroke,
	}
})

export default function Footer() {
	const Styles = useStyles()
	const { width } = useWidth()

	return <footer id="footer" className={ mergeClasses(Styles.root, width === Widths.Unset ? Styles.transparentInlineBorder : Styles.filledInlineBorder) }>
		Footer. Lorem ipsum dolor sit amet consectetur adipisicing elit. Dolorem ipsum deleniti deserunt sunt culpa tempora minima nisi rem tempore aspernatur maiores, pariatur corrupti facilis odit provident voluptas aperiam? Distinctio, ex.
	</footer>
}
