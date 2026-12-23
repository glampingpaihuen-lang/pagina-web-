import { Link } from 'react-router-dom';
import { useDocumentTitle } from '../lib/useDocumentTitle';

export function NotFoundPage() {
  useDocumentTitle('Página no encontrada');
  return (
    <section className="not-found">
      <p className="kicker">Error 404</p>
      <h1 className="display">Este sendero no lleva a ninguna parte</h1>
      <p>La página que buscas no existe o fue movida.</p>
      <Link to="/" className="btn btn--dark">Volver al inicio</Link>
    </section>
  );
}
