import { makeStyles, mergeClasses, tokens } from "@fluentui/react-components"
import { STYLE_TOKENS } from "../global"
import { useContentWidth } from "../stores/contentWidth"

const useStyles = makeStyles({
	root: {
		backgroundColor: tokens.colorNeutralBackground1,
		// minHeight: '15vh',
		marginInlineStart: STYLE_TOKENS.SIDEBAR_OFFSET,
		padding: '3rem',
	}
})

export default function Footer() {
	const Styles = useStyles()

	return <footer id="footer" className={ mergeClasses(Styles.root) }>
		<b>mirzattar</b> - Konten dilisensikan di bawah
		CC-BY-SA 4.0
	</footer>
}
