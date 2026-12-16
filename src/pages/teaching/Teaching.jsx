import React from 'react';
import { Helmet } from 'react-helmet';
import { Container, Row, Col, Card, Accordion } from 'react-bootstrap';
import styles from './Teaching.module.css';

const Teaching = () => {
    const teachingExperience = [
        {
            institution: "Universidad de Los Andes, Santiago, Chile",
            position: "Assistant Professor of Economics",
            period: "2025 - Present",
            courses: [
                "Principles of Microeconomics (undergraduate, taught in English)",
                "Development Economics",
                "Economics of Education",
                "Applied Econometrics"
            ]
        },
        {
            institution: "Harvard University, Center for International Development",
            position: "Postdoctoral Fellow",
            period: "2023 - 2024",
            courses: [
                "Research Collaboration on Colombia Education Initiative"
            ]
        },
        {
            institution: "Columbia University",
            position: "Graduate Teaching Assistant",
            period: "2018 - 2023",
            courses: [
                "Introduction to Economics",
                "Development Economics",
                "Econometrics",
                "Education Policy Analysis"
            ]
        }
    ];

    const researchSupervision = [
        {
            level: "Master's Thesis",
            count: "3 students",
            topics: "Education economics, Development economics"
        },
        {
            level: "Undergraduate Research",
            count: "5 students",
            topics: "Educational policy, Statistical analysis"
        }
    ];

    return (
        <>
            <Helmet>
                <title>Teaching Experience | Isabela Munevar, Ph.D. Economics</title>
                <meta name="description" content="Explore Isabela Munevar's teaching experience in Development Economics and Economics of Education at Universidad de Los Andes, Harvard University, and Columbia University." />
                <meta name="keywords" content="Isabela Munevar, teaching, economics professor, development economics, education economics, Universidad de Los Andes, Harvard University, Columbia University" />
                <meta name="author" content="Isabela Munevar Escalante" />
                <meta property="og:title" content="Teaching Experience | Isabela Munevar, Ph.D. Economics" />
                <meta property="og:description" content="Explore Isabela Munevar's teaching experience in Development Economics and Economics of Education." />
                <meta property="og:type" content="website" />
                <meta property="og:url" content={`${window.location.origin}/teaching`} />
                <meta name="twitter:card" content="summary" />
                <meta name="twitter:title" content="Teaching Experience | Isabela Munevar, Ph.D. Economics" />
                <meta name="twitter:description" content="Explore Isabela Munevar's teaching experience in Development Economics and Economics of Education." />
                <link rel="canonical" href={`${window.location.origin}/teaching`} />
            </Helmet>

            <div className={styles.teachingPage}>
                <Container>
                    <div className={styles.heroSection}>
                        <h1 className={styles.pageTitle}>Teaching Experience</h1>
                        <p className={styles.pageSubtitle}>
                            Passionate about education and mentoring the next generation of economists
                        </p>
                    </div>

                    <Row className="g-4">
                        <Col lg={8}>
                            <Card className={styles.sectionCard}>
                                <Card.Header>
                                    <h2 className={styles.sectionTitle}>Academic Positions</h2>
                                </Card.Header>
                                <Card.Body>
                                    <Accordion flush>
                                        {teachingExperience.map((exp, index) => (
                                            <Accordion.Item eventKey={index.toString()} key={index}>
                                                <Accordion.Header>
                                                    <div className={styles.positionHeader}>
                                                        <div>
                                                            <h4 className={styles.positionTitle}>{exp.position}</h4>
                                                            <p className={styles.institution}>{exp.institution}</p>
                                                        </div>
                                                        <span className={styles.period}>{exp.period}</span>
                                                    </div>
                                                </Accordion.Header>
                                                <Accordion.Body>
                                                    <h5>Courses Taught:</h5>
                                                    <ul className={styles.coursesList}>
                                                        {exp.courses.map((course, courseIndex) => (
                                                            <li key={courseIndex}>{course}</li>
                                                        ))}
                                                    </ul>
                                                </Accordion.Body>
                                            </Accordion.Item>
                                        ))}
                                    </Accordion>
                                </Card.Body>
                            </Card>
                        </Col>

                        <Col lg={4}>
                            <Card className={styles.sectionCard}>
                                <Card.Header>
                                    <h2 className={styles.sectionTitle}>Research Supervision</h2>
                                </Card.Header>
                                <Card.Body>
                                    {researchSupervision.map((supervision, index) => (
                                        <div key={index} className={styles.supervisionItem}>
                                            <h5 className={styles.supervisionLevel}>{supervision.level}</h5>
                                            <p className={styles.supervisionCount}>{supervision.count}</p>
                                            <p className={styles.supervisionTopics}>{supervision.topics}</p>
                                        </div>
                                    ))}
                                </Card.Body>
                            </Card>

                            <Card className={styles.sectionCard}>
                                <Card.Header>
                                    <h2 className={styles.sectionTitle}>Teaching Philosophy</h2>
                                </Card.Header>
                                <Card.Body>
                                    <p className={styles.philosophyText}>
                                        I believe in creating an inclusive learning environment where students 
                                        can engage critically with economic theory and its real-world applications, 
                                        particularly in development and education contexts.
                                    </p>
                                </Card.Body>
                            </Card>
                        </Col>
                    </Row>
                </Container>
            </div>
        </>
    );
};

export default Teaching;
