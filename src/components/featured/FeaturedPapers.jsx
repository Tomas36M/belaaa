import { Container, Row, Col, Card } from 'react-bootstrap';
import styles from './FeaturedPapers.module.css';

const FeaturedPapers = () => {
    const papers = [
        {
            title: "The Catholic School Advantage Revisited: Evidence from Chile’s Admission Lotteries",
            authors: ["Isabela Munevar"],
            year: 2026,
            link: "https://drive.google.com/file/d/1-5JNUE-YsvcwkM-lyoXolypNQJba7_8X/view?usp=sharing",
            description: "Using admission lotteries in Chile, where religious and secular voucher schools are funded under the same rules, I estimate the effects of attending a Catholic school. Following five cohorts of ninth-grade applicants, I find small gains in test scores, but no larger than those in secular voucher schools. Catholic schooling does not improve grade progression and leads to lower school grades and fewer university admission offers. Finally, observational measures of school effectiveness predict gains in test performance and school grades about five times as large as those estimated using the lotteries."
        },
        {
            title: "The impact of decentralized decision-making on student outcomes and teacher quality: Evidence from Colombia",
            authors: ["G. Elacqua", "I. Munevar", "F. Sanchez", "H. Santos"],
            year: 2021,
            link: "https://www.sciencedirect.com/science/article/abs/pii/S0305750X20305064?via%3Dihub",
            description: "Based on Colombia's 2001 policy granting near-complete educational autonomy to municipalities with a 2002 population exceeding 100,000, this study employs difference-in-differences and regression discontinuity designs to evaluate the impact of administrative decentralization. Compared to municipalities under centralized departmental control, certified municipalities significantly improved student enrollment, student achievement, and teacher quality (measured by education levels and entry exam scores). Mediation analysis reveals that these better student outcomes were partially explained by the hiring of higher-quality teachers in certified areas, and to a much lesser extent, by increased local investment in education. Crucially, the superior results are attributed less to the total resources managed and more to significantly better resource allocation and efficiency gains, likely due to lower transaction costs in aligning local preferences with educational interventions."
        }
    ];

    return (
        <section className={styles.featuredSection}>
            <Container fluid>
                <div className={styles.sectionHeader}>
                    <h2 className={styles.sectionTitle}>Featured Research</h2>
                    <div className={styles.titleLine}></div>
                </div>
                <Row className="align-items-stretch"> {/* Paso 1 */}
                    {papers.map((paper, index) => (
                        <Col md={6} key={index}>
                            <Card className={`${styles.paperCard} h-100 d-flex flex-column`}> {/* Paso 2 */}
                                <Card.Body className="d-flex flex-column"> {/* Paso 3 */}
                                    <div className={styles.cardHeader}>
                                        <div className={styles.yearBadge}>{paper.year}</div>
                                        <Card.Title className={styles.paperTitle}>{paper.title}</Card.Title>
                                    </div>
                                    <div className={styles.authors}>{paper.authors.join(', ')}</div>
                                    <p className={styles.description}>{paper.description}</p>
                                    <div className={`${styles.cardFooter} mt-auto`}> {/* Paso 4 */}
                                        <a
                                            href={paper.link}
                                            className={styles.linkButton}
                                            target="_blank"
                                            rel="noopener noreferrer"
                                        >
                                            Read Full Paper
                                            <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" fill="currentColor" viewBox="0 0 16 16">
                                                <path fillRule="evenodd" d="M8 4a.5.5 0 0 1 .5.5v5.793l2.146-2.147a.5.5 0 0 1 .708.708l-3 3a.5.5 0 0 1-.708 0l-3-3a.5.5 0 1 1 .708-.708L7.5 10.293V4.5A.5.5 0 0 1 8 4z" />
                                            </svg>
                                        </a>
                                    </div>
                                </Card.Body>
                            </Card>
                        </Col>
                    ))}
                </Row>
            </Container>
        </section>
    );
};

export default FeaturedPapers;