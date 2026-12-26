import { Body1, Body2, Display, LargeTitle, makeResetStyles, Subtitle1, Title1, tokens } from "@fluentui/react-components"
import { createRoot } from 'react-dom/client'

import PrimaryLayout from '../layouts/PrimaryLayout.tsx'

import App from '../app.tsx'
import '../global.css'
import ArticleHeader from "../components/ArticleHeader.tsx"
import { useDocumentTitle } from "../stores/documentTitle.ts"


const useHeadingStyle = makeResetStyles({
	color: tokens.colorNeutralForegroundOnBrand,
	fontWeight: 'initial'
})

export default function Index() {
	const HeadingStyle = useHeadingStyle()
	useDocumentTitle("index")

	return (
		<PrimaryLayout>
			<ArticleHeader>
				<Display as="h1" block className={ HeadingStyle }>Halo!</Display>
				<Body2 as="h2" block className={ HeadingStyle }>Nama saya <b>Mirza Attar Fauzie</b>, kerap dipanggil <b>Attar</b>.</Body2>
			</ArticleHeader>
			<br />
			<Body2 as="p" block>Saya adalah seorang mahasiswa Universitas Indonesia, jurusan Ilmu Komputer S1.</Body2>
			<br />
			<Title1 as="h2" block>Tentang saya</Title1>
			<Body2 as="p" block>Saya memiliki pengalaman ekstensif dalam pemrograman berbasis web. Saya juga memiliki pengalaman dalam kepengurusan <abbr title="continuous integration/continuous deployment">CI/CD</abbr>, proyek-proyek <abbr title="free (and) open source">FOSS</abbr>, kolaborasi dalam komunitas, dan kerjasama dan manajemen tim skala kecil sampai menengah.</Body2>
			<br />
			<Body2 as="p" block>Saya penutur asli Bahasa Indonesia, dengan kemampuan bahasa Inggris tingkat profesional.</Body2>
			<br />
			<Body1 style={ { color: tokens.colorNeutralForeground3 } } as="p" block>Situs ini masih dalam pembangunan, tetapi silahkan melihat-lihat. Gunakan 3 tombol di bilah samping untuk lihat semua opsi layout yang tersedia.</Body1>
			<br />
		</PrimaryLayout>
	)
}

createRoot(document.getElementById('root')!).render(
	<App><Index /></App>
)
