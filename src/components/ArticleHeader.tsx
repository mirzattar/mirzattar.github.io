import { makeResetStyles, mergeClasses, tokens } from "@fluentui/react-components"
import type { Property } from "csstype"
import type { CSSProperties, PropsWithChildren } from "react"

interface Props extends PropsWithChildren {
	customColor?: Property.Color
}

const CustomColorVarname = "custom-color" as const

const useRootStyles = makeResetStyles({
	padding: tokens.spacingHorizontalL,
	marginBlockEnd: tokens.spacingVerticalL,
	borderRadius: tokens.borderRadiusXLarge
})

export default function ArticleHeader({ children, customColor, ...props }: Props) {
	const rootStyle = useRootStyles()

	const cssVars = {
		[ `--${ CustomColorVarname }` ]: customColor,
		background: customColor ?? `linear-gradient(to bottom right, ${ tokens.colorBrandBackground3Static }, ${ tokens.colorBrandBackgroundStatic }, ${ tokens.colorBrandBackground4Static })`
	} as CSSProperties

	return (
		<header id="header" data-color={ customColor } className={ mergeClasses(rootStyle) } style={ cssVars } { ...props }>
			{ children }
		</header>
	)
}
