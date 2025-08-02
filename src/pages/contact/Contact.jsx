// src/pages/Contact.js
import { Container, Row, Col, Form, Button } from 'react-bootstrap';
import styles from './Contact.module.css';
import { Helmet } from 'react-helmet';

export default function Contact() {
    const handleSubmit = (e) => {
        e.preventDefault();
        // Aquí iría la lógica para enviar el formulario
        alert('Message sent successfully!');
    };

    return (
        <>
            <Helmet>
                <title>Contact | Isabela Munevar, Ph.D. Economics</title>
                <meta name="description" content="Contact Isabela Munevar for academic collaborations, research inquiries, and educational partnerships. Get in touch with an expert in Development Economics and Economics of Education." />
                <meta name="keywords" content="contact Isabela Munevar, economics collaboration, research partnerships, development economics expert, education economics consultation, academic inquiry" />
                <meta name="author" content="Isabela Munevar Escalante" />
                <meta property="og:title" content="Contact | Isabela Munevar, Ph.D. Economics" />
                <meta property="og:description" content="Contact Isabela Munevar for academic collaborations, research inquiries, and educational partnerships." />
                <meta property="og:type" content="website" />
                <meta property="og:url" content={`${window.location.origin}/contact`} />
                <meta name="twitter:card" content="summary" />
                <meta name="twitter:title" content="Contact | Isabela Munevar, Ph.D. Economics" />
                <meta name="twitter:description" content="Contact Isabela Munevar for academic collaborations, research inquiries, and educational partnerships." />
                <link rel="canonical" href={`${window.location.origin}/contact`} />
            </Helmet>

            <div className={styles.heroSection}>
                <Container>
                    <h1 className={styles.heroTitle}>Get in Touch</h1>
                    <p className={styles.heroSubtitle}>I welcome academic collaborations and research inquiries</p>
                </Container>
            </div>

            <Container className={styles.contactContainer}>
                <Row className="g-5">
                    <Col lg={7}>
                        <div className={styles.formCard}>
                            <h2 className={styles.sectionTitle}>Send a Message</h2>

                            <Form onSubmit={handleSubmit}>
                                <Row className="mb-3">
                                    <Col md={6}>
                                        <Form.Group controlId="formName">
                                            <Form.Label>Full Name *</Form.Label>
                                            <Form.Control type="text" required />
                                        </Form.Group>
                                    </Col>
                                    <Col md={6}>
                                        <Form.Group controlId="formEmail">
                                            <Form.Label>Email Address *</Form.Label>
                                            <Form.Control type="email" required />
                                        </Form.Group>
                                    </Col>
                                </Row>

                                <Form.Group className="mb-3" controlId="formSubject">
                                    <Form.Label>Subject *</Form.Label>
                                    <Form.Control type="text" required />
                                </Form.Group>

                                <Form.Group className="mb-4" controlId="formMessage">
                                    <Form.Label>Message *</Form.Label>
                                    <Form.Control as="textarea" rows={5} required />
                                </Form.Group>

                                <div className="d-grid">
                                    <Button variant="primary" type="submit" className={styles.submitButton}>
                                        Send Message
                                    </Button>
                                </div>
                            </Form>
                        </div>
                    </Col>
                </Row>
            </Container>
        </>
    );
}