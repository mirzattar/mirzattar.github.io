import { Body1, Carousel, CarouselCard, CarouselNav, CarouselNavButton, CarouselNavContainer, CarouselSlider, CarouselViewport, Image, makeResetStyles, makeStyles, Title3, tokens } from "@fluentui/react-components"
import { STYLE_TOKENS } from "../global"

interface CarouselItem {
	title: string
	description?: string
	imageSrc?: string
	showcaseBg: string
	link: string
}

const CarouselItems: CarouselItem[] = [
	{
		title: 'Website Zenith',
		description: 'Salah satu dari developer inti website angkatan 2026 Fasilkom (Zenith).',
		link: '/projects/zenith-site',
		showcaseBg: `linear-gradient(to bottom right, red, blue)`
	},
	{
		title: 'sso-ui',
		description: 'Library yang digunakan \'sso-ui-cf-workers\'. Isomorfik.',
		link: 'projects/sso-ui',
		showcaseBg: '#FEDD02'
	},
	{
		title: 'sso-ui-cf-workers',
		description: 'Sebuah implementasi broker otentikasi untuk sistem CAS SSO UI. Stateless, ramah privasi, dan hampir gratis dijalankan dalam Cloudflare Workers.',
		link: '/projects/sso-ui-cf-workers',
		showcaseBg: 'linear-gradient(to right, #F38020, #FEDD02)'
	},
	{
		title: 'Tema-tema gelap',
		description: 'Beberapa tema gelap untuk website-website yang digunakan oleh mahasiswa UI dan Fasilkom.',
		link: '/projects/userstyles',
		showcaseBg: `repeating-linear-gradient(to right, #333, #333 40px, black 40px, black 60px)`
	},
]

interface ProjectCardProps {
	title: string
	description?: string
	index: number
	imageSrc?: string
	showcaseBg?: string
	link: string
}

const useProjectCardStyle = makeStyles({
	root: {
		// minHeight: '10rem',
		maxWidth: '50vw',
		marginInline: tokens.spacingHorizontalXL,
		// flex: '1'
	},
	showcaseContainer: {
		minHeight: '10rem',
		borderRadius: `${tokens.borderRadiusLarge} ${tokens.borderRadiusLarge} 0 0`,
	},
	descriptionContainer: {
		// height: 'max-content',
		display: 'flex',
		flexDirection: 'column',
		gap: tokens.spacingVerticalS,
		backgroundColor: tokens.colorNeutralBackground2,
		justifyContent: 'space-between',
		borderRadius: `0 0 ${tokens.borderRadiusLarge} ${tokens.borderRadiusLarge}`,
		padding: tokens.spacingHorizontalL
	},
	link: {
		color: tokens.colorNeutralForeground1,
		textDecorationColor: 'transparent'
	},
	title: {
		whiteSpace: 'nowrap'
	}
})

function ProjectCard({ title, description, index, imageSrc, showcaseBg, link }: ProjectCardProps) {
	const Styles = useProjectCardStyle()

	return (
		<CarouselCard className={ Styles.root } id={ `project-carousel-${index}` }>
			<a href={ link } className={ Styles.link }>
				<div className={ Styles.showcaseContainer } style={ { background: showcaseBg } }><Image fit="cover" src={ imageSrc } /></div>
				<div className={ Styles.descriptionContainer }>
					<Title3 as="h3" className={ Styles.title }>{ title }</Title3>
					<Body1 as="p">{ description }</Body1>
				</div>
			</a>
		</CarouselCard >
	)
}

const useCarouselStyles = makeResetStyles({
	marginBlock: tokens.spacingVerticalL,
	maxWidth: '80vw',
	marginInline: 'auto'
})

interface ProjectsCarouselProps {
	rotationFrequency?: number
	disableRotation?: boolean
}

export default function ProjectsCarousel({ rotationFrequency, disableRotation }: ProjectsCarouselProps) {
	const Styles = useCarouselStyles()

	return (
		<Carousel className={ Styles } groupSize={ 1 } circular autoplayInterval={ rotationFrequency } >
			<CarouselViewport>
				<CarouselSlider>
					{
						CarouselItems.map((item, index) => (
							<ProjectCard
								title={ item.title }
								description={ item.description }
								imageSrc={ item.imageSrc }
								showcaseBg={ item.showcaseBg }
								index={ index }
								key={ `item-${index}` }
								link={ item.link }
							/>
						))
					}
				</CarouselSlider>
			</CarouselViewport>
			<CarouselNavContainer
				autoplayTooltip={ { content: "Putar otomatis", relationship: "label" } }
				nextTooltip={ { content: "Selanjutnya", relationship: "label" } }
				prevTooltip={ { content: "Sebelumnya", relationship: "label" } }
			>
				<CarouselNav>
					{ index => <CarouselNavButton aria-label={ `Carousel button ${index}` }></CarouselNavButton> }
				</CarouselNav>
			</CarouselNavContainer>
		</Carousel>
	)
}
