import { Body1, Body2, Display } from "@fluentui/react-components"
import { createRoot } from 'react-dom/client'
import App from '../app.tsx'
import '../global.css'
import PrimaryLayout from '../layouts/PrimaryLayout.tsx'

interface Props { }

export default function Index(_props: Props) {
	return (
		<PrimaryLayout>
			<Display as="h1" block>Hello world!</Display>
			<Body2 as="p" block>Use the buttons on the bottom left to toggle different viewing settings.</Body2>
			<br />
			<Body1 as="p" block>Lorem ipsum dolor sit amet consectetur adipisicing elit. Repellendus magnam quis praesentium repudiandae blanditiis? Maiores sequi velit ducimus, rerum ipsa modi vitae sit debitis maxime repudiandae laboriosam animi, eligendi recusandae.</Body1>
		</PrimaryLayout>
	)
}

createRoot(document.getElementById('root')!).render(
	<App><Index /></App>
)
