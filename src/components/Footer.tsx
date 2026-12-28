import { Body1, makeResetStyles, makeStyles, mergeClasses, tokens } from "@fluentui/react-components"
import { STYLE_TOKENS } from "../global"
import { useIsPortrait } from "../hooks/useIsPortrait"
import { SideBarLocations, useSideBarState } from "../stores/sideBar"

const useRootStyles = makeResetStyles({
	display: 'flex',
	alignItems: 'center',
	justifyContent: 'center',
	backgroundColor: tokens.colorNeutralBackground1,
	paddingInline: tokens.spacingHorizontalXXXL,
	paddingBlock: tokens.spacingVerticalL,
	minHeight: STYLE_TOKENS.SIDEBAR_OFFSET,
	borderBlockStartStyle: 'solid',
	borderBlockStartColor: tokens.colorNeutralStroke4,
	borderBlockStartWidth: tokens.strokeWidthThin,
})

const useStyles = makeStyles({
	inlineSidebarOffset: {
		marginInlineStart: STYLE_TOKENS.SIDEBAR_OFFSET,
	}
})

export default function Footer() {
	const rootClassName = useRootStyles()
	const styles = useStyles()
	const isPortrait = useIsPortrait()
	const { sideBarLocation } = useSideBarState()

	return <footer id="footer" className={ mergeClasses(rootClassName, !(isPortrait || sideBarLocation === SideBarLocations.Top) && styles.inlineSidebarOffset) }>
		<Body1 as="span" style={ { color: tokens.colorNeutralForeground3 } } block>
			<b>mirzattar</b> - Konten dilisensikan di bawah
			CC-BY-SA 4.0. Situs ini masih dalam pembangunan, tetapi silahkan melihat-lihat. Gunakan 3 tombol di bilah samping untuk lihat semua opsi layout yang tersedia.
		</Body1>
	</footer>
}
