import { Body1, Body2, Display, LargeTitle, makeResetStyles, Subtitle1, tokens } from "@fluentui/react-components"
import { createRoot } from 'react-dom/client'

import PrimaryLayout from '../layouts/PrimaryLayout.tsx'

import App from '../app.tsx'
import '../global.css'
import ArticleHeader from "../components/ArticleHeader.tsx"

const useHeadingStyle = makeResetStyles({
	color: tokens.colorNeutralForegroundOnBrand,
	fontWeight: 'initial'
})

export default function Index() {
	const HeadingStyle = useHeadingStyle()

	return (
		<PrimaryLayout>
			<ArticleHeader>
				<Display as="h1" block className={ HeadingStyle }>Halo!</Display>
				<Body2 as="h2" block className={ HeadingStyle }>Nama saya <b>Mirza Attar Fauzie</b></Body2>
			</ArticleHeader>
			<Body2 as="p" block>Situs ini masih dalam pembangunan, tetapi silahkan melihat-lihat.</Body2>
			<br />
			<Body1 as="p" block>Gunakan 3 tombol di kiri bawah untuk lihat semua opsi layout yang tersedia.</Body1>
		</PrimaryLayout>
	)
}

createRoot(document.getElementById('root')!).render(
	<App><Index /></App>
)
