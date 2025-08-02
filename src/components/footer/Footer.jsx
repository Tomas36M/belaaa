import { Container, Row, Col } from 'react-bootstrap';
import { AiOutlineLinkedin, AiOutlineTwitter, AiOutlineMail } from 'react-icons/ai';
import styles from './Footer.module.css';
import { Link } from 'react-router-dom';

const Footer = () => {
    return (
        <footer className={styles.footer}>
            <Container>
                <Row className={styles.footerContent}>
                    {/* Columna de Información */}
                    <Col md={4} className={`${styles.footerColumn} text-center`}>
                        <div className={styles.brandSection}>
                            <h3 className={styles.name}>Isabela Munevar Escalante</h3>
                            <p className={styles.title}>Ph.D. Economics Researcher</p>
                            <div className={styles.contactInfo}>
                                <AiOutlineMail className={styles.icon} />
                                <a href="mailto:isabela.munevar@gmail.com" className={styles.email}>
                                    isabela.munevar@gmail.com
                                </a>
                            </div>
                        </div>
                    </Col>

                    <Col md={4} className={`${styles.footerColumn} text-center`}>
                        <div className="w-100">
                            <h4 className={styles.sectionTitle}>Academic Resources</h4>
                            <div className={styles.links}>
                                <a href="https://drive.google.com/file/d/1-7FQISgfFtMCkf7RBzzbssxEuIuWUS8B/view" className={styles.link}>Curriculum Vitae</a>
                                <a href="https://drive.google.com/file/d/1-3cDnAZkriPOyRf-UxvzcHNYCrDJY17p/view" className={styles.link}>Job Market Paper</a>
                                <Link to='/research' className={styles.link}>Research Portfolio</Link>
                            </div>
                        </div>
                    </Col>

                    <Col md={4} className={`${styles.footerColumn} text-center`}>
                        <div className="w-100">
                            <h4 className={styles.sectionTitle}>Connect</h4>
                            <div className={styles.socialLinks}>
                                <a href="https://www.linkedin.com/in/isabela-munevar-escalante-236240208/" className={styles.socialLink}>
                                    <AiOutlineLinkedin className={styles.socialIcon} />
                                    LinkedIn Profile
                                </a>
                                <a href="https://x.com/munevar_isabela?lang=en" className={styles.socialLink}>
                                    <AiOutlineTwitter className={styles.socialIcon} />
                                    Academic Twitter
                                </a>
                                <a href="mailto:isabela.munevar@gmail.com" className={styles.socialLink}>
                                    <AiOutlineMail className={styles.socialIcon} />
                                    Email Contact
                                </a>
                            </div>
                        </div>
                    </Col>
                </Row>

                <div className={styles.copyrightSection}>
                    <p>© {new Date().getFullYear()} Isabela Munevar Escalante. All rights reserved.</p>
                </div>
            </Container>
        </footer>
    );
};

export default Footer;