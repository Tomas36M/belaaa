// src/pages/NotFound.jsx
import { Link } from 'react-router-dom';
import { Helmet } from 'react-helmet';
import styles from './NotFound.module.css'; // Opcional: archivo de estilos

export default function NotFound() {
  return (
    <>
      <Helmet>
        <title>Page Not Found | Isabela Munevar, Ph.D. Economics</title>
        <meta name="description" content="The page you're looking for doesn't exist. Return to Isabela Munevar's homepage to explore her research in Development Economics and Economics of Education." />
        <meta name="robots" content="noindex, nofollow" />
      </Helmet>
      
      <div className={styles.container}>
        <h1>404 - Página no encontrada</h1>
        <p>La página que estás buscando no existe o ha sido movida.</p>
        <Link to="/" className={styles.homeLink}>
          Volver al inicio
        </Link>
      </div>
    </>
  );
}