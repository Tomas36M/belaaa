import { Helmet } from 'react-helmet';

const SEOHelmet = ({ 
    title, 
    description, 
    keywords = "", 
    url = "", 
    image = "", 
    type = "website",
    noIndex = false,
    structuredData = null 
}) => {
    const baseUrl = window.location.origin;
    const fullUrl = url ? `${baseUrl}${url}` : baseUrl;
    const fullImage = image ? `${baseUrl}${image}` : `${baseUrl}/src/assets/foto-bela.jpg`;

    return (
        <Helmet>
            <title>{title}</title>
            <meta name="description" content={description} />
            {keywords && <meta name="keywords" content={keywords} />}
            <meta name="author" content="Isabela Munevar Escalante" />
            
            {/* Open Graph */}
            <meta property="og:title" content={title} />
            <meta property="og:description" content={description} />
            <meta property="og:type" content={type} />
            <meta property="og:url" content={fullUrl} />
            <meta property="og:image" content={fullImage} />
            <meta property="og:site_name" content="Isabela Munevar - Economics Research" />
            
            {/* Twitter Card */}
            <meta name="twitter:card" content="summary_large_image" />
            <meta name="twitter:title" content={title} />
            <meta name="twitter:description" content={description} />
            <meta name="twitter:image" content={fullImage} />
            
            {/* Canonical URL */}
            <link rel="canonical" href={fullUrl} />
            
            {/* Robots */}
            {noIndex && <meta name="robots" content="noindex, nofollow" />}
            
            {/* Structured Data */}
            {structuredData && (
                <script type="application/ld+json">
                    {JSON.stringify(structuredData)}
                </script>
            )}
            
            {/* Additional SEO meta tags */}
            <meta name="viewport" content="width=device-width, initial-scale=1.0" />
            <meta httpEquiv="Content-Type" content="text/html; charset=utf-8" />
            <meta name="language" content="English" />
            <meta name="revisit-after" content="7 days" />
            <meta name="distribution" content="web" />
            <meta name="rating" content="general" />
        </Helmet>
    );
};

export default SEOHelmet;
