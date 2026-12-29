import { Link } from 'react-router-dom';
import HeaderLogo from '../components/HeaderLogo';
import Container from '../components/ui/Container';

const LINK =
  'rounded transition-colors hover:text-app-accent focus-visible:outline focus-visible:outline-2 focus-visible:outline-app-accent';

export default function Footer() {
  return (
    <footer className="bg-app-banner text-[15px] text-app-secondary">
      <Container className="flex flex-col items-start gap-5 py-9 xl:flex-row xl:items-center xl:justify-between">
        <HeaderLogo className="h-5" />
        <div className="flex flex-wrap gap-x-6 gap-y-2.5">
          <Link to="/privacy" className={LINK}>
            Política de privacidad
          </Link>
          <Link to="/terms" className={LINK}>
            Términos de uso
          </Link>
          <Link to="/delete-account" className={LINK}>
            Eliminar cuenta
          </Link>
          <a href="mailto:soporte@fullbo.app" className={LINK}>
            soporte@fullbo.app
          </a>
        </div>
        <p>© 2026 FULLBO. Uruguay.</p>
      </Container>
    </footer>
  );
}
