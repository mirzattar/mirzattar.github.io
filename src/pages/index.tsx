import { createRoot } from 'react-dom/client'
import '../global.css'
import App from '../app.tsx'

import { Body1, Button, Display } from "@fluentui/react-components"
import { useTheme } from "../stores/theme"
import PrimaryLayout from '../layouts/PrimaryLayout.tsx'
import { useWidth } from '../stores/width.ts'

interface Props { }

export default function Index(_props: Props) {
	const { toggleTheme } = useTheme()
	const { toggleWidth } = useWidth()

	return (
		<PrimaryLayout>
			<Display as="h1" block>Hello world!</Display>
			<Body1 as="p" block>Lorem, ipsum dolor sit amet consectetur adipisicing elit. Sunt, laborum nemo doloribus incidunt harum ratione, ea aliquid dignissimos, recusandae voluptas ullam minima fugiat iste necessitatibus placeat in mollitia. Voluptatem, explicabo.</Body1>
			<div style={ { display: 'flex', gap: '1rem', marginBlock: '1rem' } }>
				<Button appearance='primary' onClick={ toggleTheme }>Toggle theme</Button>
				<Button appearance='secondary' onClick={ toggleWidth }>Toggle width</Button>
			</div>
		</PrimaryLayout>
	)
}

createRoot(document.getElementById('root')!).render(
	<App><Index /></App>
)
