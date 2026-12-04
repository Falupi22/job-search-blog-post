import { Helmet } from 'react-helmet-async'
import { useLocation } from 'react-router-dom'
import { SITE_NAME, SITE_URL } from '../../lib/site'


interface SeoProps {
    title: string
    description: string
    image?: string
    type?: 'website' | 'article' | 'profile'
    jsonLd?: Record<string, unknown>
}

const Seo = ({ title, description, image = '/images/journey-og.png', type = 'website', jsonLd }: SeoProps) => {
    const { pathname } = useLocation()
    const fullTitle = title === SITE_NAME ? title : `${title} | ${SITE_NAME}`
    const url = `${SITE_URL}${pathname}`
    const imageUrl = image.startsWith('http') ? image : `${SITE_URL}${image}`

    return (
        <Helmet>
            <title>{fullTitle}</title>
            <meta name='description' content={description} />
            {SITE_URL && <link rel='canonical' href={url} />}
            <meta property='og:site_name' content={SITE_NAME} />
            <meta property='og:title' content={fullTitle} />
            <meta property='og:description' content={description} />
            <meta property='og:type' content={type} />
            {SITE_URL && <meta property='og:url' content={url} />}
            <meta property='og:image' content={imageUrl} />
            <meta name='twitter:card' content='summary_large_image' />
            <meta name='twitter:title' content={fullTitle} />
            <meta name='twitter:description' content={description} />
            {jsonLd && <script type='application/ld+json'>{JSON.stringify(jsonLd).replace(/</g, '\u003c')}</script>}
        </Helmet>
    )
}

export default Seo
