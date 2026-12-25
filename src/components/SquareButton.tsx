import { Button, makeResetStyles, mergeClasses, type ButtonProps, type ForwardRefComponent } from '@fluentui/react-components'
import { forwardRef } from 'react'

const useSquareStyles = makeResetStyles({
	aspectRatio: '1 / 1',
	minWidth: 'unset',
	padding: 0,
})

export const SquareButton: ForwardRefComponent<ButtonProps> = forwardRef(({ className, ...props }, ref) => {
	const squareClassName = useSquareStyles()

	return (
		<Button
			ref={ ref }
			className={ mergeClasses(squareClassName, className) }
			{ ...props }
		/>
	)
}
)

SquareButton.displayName = 'SquareButton'
