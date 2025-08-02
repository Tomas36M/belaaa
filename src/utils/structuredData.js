// Structured data helpers for different page types

export const personStructuredData = {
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
    "url": typeof window !== 'undefined' ? window.location.origin : "",
    "image": typeof window !== 'undefined' ? `${window.location.origin}/src/assets/foto-bela.jpg` : "",
    "sameAs": [
        // Add social media or academic profiles here when available
        // "https://twitter.com/IsabelaMunevar",
        // "https://linkedin.com/in/isabelamunevar",
        // "https://scholar.google.com/citations?user=..."
    ]
};

export const researchPageStructuredData = {
    "@context": "https://schema.org",
    "@type": "WebPage",
    "name": "Research Publications - Isabela Munevar",
    "description": "Research publications and work in progress by Isabela Munevar in Development Economics and Economics of Education",
    "url": typeof window !== 'undefined' ? `${window.location.origin}/research` : "",
    "author": {
        "@type": "Person",
        "name": "Isabela Munevar Escalante"
    },
    "about": [
        {
            "@type": "Thing",
            "name": "Development Economics"
        },
        {
            "@type": "Thing", 
            "name": "Economics of Education"
        },
        {
            "@type": "Thing",
            "name": "Catholic Schools Research"
        }
    ]
};

export const teachingPageStructuredData = {
    "@context": "https://schema.org",
    "@type": "WebPage",
    "name": "Teaching Experience - Isabela Munevar",
    "description": "Teaching experience and academic positions of Isabela Munevar in Economics",
    "url": typeof window !== 'undefined' ? `${window.location.origin}/teaching` : "",
    "author": {
        "@type": "Person",
        "name": "Isabela Munevar Escalante"
    },
    "about": [
        {
            "@type": "Course",
            "name": "Development Economics"
        },
        {
            "@type": "Course",
            "name": "Economics of Education"
        },
        {
            "@type": "Course",
            "name": "Applied Econometrics"
        }
    ]
};

export const contactPageStructuredData = {
    "@context": "https://schema.org",
    "@type": "ContactPage",
    "name": "Contact - Isabela Munevar",
    "description": "Contact information for academic collaborations and research inquiries",
    "url": typeof window !== 'undefined' ? `${window.location.origin}/contact` : "",
    "author": {
        "@type": "Person",
        "name": "Isabela Munevar Escalante"
    }
};
