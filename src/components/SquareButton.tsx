import {
	Button, makeStyles, mergeClasses, type ButtonProps, type ForwardRefComponent
} from '@fluentui/react-components'
import React from 'react'

const useStyles = makeStyles({
	square: {
		aspectRatio: '1 / 1',
		minWidth: 'unset',
		padding: 0,
	},
})

export const SquareButton: ForwardRefComponent<ButtonProps> = React.forwardRef(
	({ className, ...props }, ref) => {
		const styles = useStyles()

		return (
			<Button
				ref={ ref }
				{ ...props }
				className={ mergeClasses(styles.square, className) }
			/>
		)
	}
)

SquareButton.displayName = 'SquareButton'
