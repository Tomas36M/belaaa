import { Helmet } from 'react-helmet';
import { Image } from 'react-bootstrap';
import TeachingExperience from '../../components/teaching/TeachingExperience';
import Footer from '../../components/footer/Footer';
import styles from './Home.module.css';
import belaPic from '../../assets/foto-bela.jpg';
import FeaturedPapers from '../../components/featured/FeaturedPapers';

export default function Home() {
    return (
        <div className={styles.layoutContainer}>
            <Helmet>
                <title>Isabela Munevar, Ph.D. Economics | Development Economics & Education Research</title>
                <meta name="description" content="Welcome to the official website of Isabela Munevar Escalante, Assistant Professor of Economics at Universidad de Los Andes, Chile. Expert in Development Economics and Economics of Education with research on Catholic schools, educational policy, and student outcomes." />
                <meta name="keywords" content="Isabela Munevar, economics professor, development economics, education economics, Universidad de Los Andes Chile, Harvard University, Columbia University, Catholic schools research, educational policy, Chile education, Colombia education" />
                <meta name="author" content="Isabela Munevar Escalante" />
                <meta property="og:title" content="Isabela Munevar, Ph.D. Economics | Development Economics & Education Research" />
                <meta property="og:description" content="Assistant Professor of Economics specializing in Development Economics and Economics of Education. Research on educational policy and student outcomes." />
                <meta property="og:type" content="website" />
                <meta property="og:url" content={window.location.origin} />
                <meta property="og:image" content={`${window.location.origin}/src/assets/foto-bela.jpg`} />
                <meta name="twitter:card" content="summary_large_image" />
                <meta name="twitter:title" content="Isabela Munevar, Ph.D. Economics | Development Economics & Education Research" />
                <meta name="twitter:description" content="Assistant Professor of Economics specializing in Development Economics and Economics of Education." />
                <meta name="twitter:image" content={`${window.location.origin}/src/assets/foto-bela.jpg`} />
                <link rel="canonical" href={window.location.origin} />
                <script type="application/ld+json">
                    {JSON.stringify({
                        "@context": "https://schema.org",
                        "@type": "Person",
                        "name": "Isabela Munevar Escalante",
                        "jobTitle": "Assistant Professor of Economics",
                        "affiliation": {
                            "@type": "Organization",
                            "name": "Universidad de Los Andes",
                            "address": {
                                "@type": "PostalAddress",
                                "addressCountry": "Chile",
                                "addressLocality": "Santiago"
                            }
                        },
                        "alumniOf": [
                            {
                                "@type": "Organization",
                                "name": "Columbia University",
                                "degree": "PhD in Economics and Education"
                            },
                            {
                                "@type": "Organization", 
                                "name": "Universidad de Los Andes",
                                "address": {
                                    "@type": "PostalAddress",
                                    "addressCountry": "Colombia",
                                    "addressLocality": "Bogotá"
                                },
                                "degree": "BA and MA in Economics"
                            }
                        ],
                        "knowsAbout": [
                            "Development Economics",
                            "Economics of Education", 
                            "Educational Policy",
                            "Catholic Schools Research",
                            "Student Outcomes"
                        ],
                        "url": window.location.origin,
                        "image": `${window.location.origin}/src/assets/foto-bela.jpg`
                    })}
                </script>
            </Helmet>

            <main className={styles.mainContent}>
                <div className={styles.imageColumn}>
                    <Image
                        src={belaPic}
                        alt="Isabela Munevar Escalante"
                        className={styles.profileImage}
                    />
                </div>

                <div className={styles.textColumn}>
                    <div className={styles.textContent}>
                        <h1 className={styles.title}>Isabela Munevar Escalante, Ph.D.</h1>
                        <h2 className={styles.subtitle}>Economist | Education Researcher</h2>

                        <div className={styles.bioText}>
                            <p>
                                I am an Assistant Professor of Economics at Universidad de Los Andes in Santiago, Chile. I recently completed a postdoctoral fellowship at the Center for International Development at Harvard University, where I collaborated with Professors Asim Khwaja on the Colombia Education Initiative.
                            </p>
                            <p>
                                I am also a Fellow of the <a href="https://cdep.sipa.columbia.edu/directory/isabela-munevar" target="_blank" rel="noopener noreferrer">Center for Development Economics and Policy (CDEP)</a> at Columbia University.
                            </p>
                            <p>
                                My research focuses on Development Economics and the Economics of Education. I study how different educational models and public policies shape student outcomes, with particular interest in identifying the most effective environments for students with diverse backgrounds.
                            </p>
                            <p>
                                I hold a PhD in Economics and Education from Columbia University, and a BA and MA in Economics from Universidad de Los Andes in Bogotá, Colombia.
                            </p>
                        </div>
                    </div>
                </div>
            </main>
            <FeaturedPapers />
            <TeachingExperience />
            <Footer />
        </div>
    );
}