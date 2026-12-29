import { Link } from 'react-router-dom';
import HeaderLogo from '../components/HeaderLogo';
import Container from '../components/ui/Container';

const LINK =
  'hidden text-base font-semibold text-app-body transition-colors hover:text-app-accent focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-app-accent md:block';

/** Shared with the legal pages, so section links go through `/`. */
export default function Navbar() {
  return (
    <nav className="sticky top-0 z-20 border-b border-white/10 bg-app-banner">
      <Container className="flex h-[68px] items-center justify-between">
        <Link to="/" aria-label="FULLBO, inicio" className="focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-app-accent">
          <HeaderLogo className="h-6" />
        </Link>
        <div className="flex items-center gap-7">
          <a href="/#como-funciona" className={LINK}>
            Cómo funciona
          </a>
          <a href="/#rangos" className={LINK}>
            Rangos
          </a>
          <a href="mailto:soporte@fullbo.app" className={LINK}>
            Contacto
          </a>
          <a
            href="/#descargar"
            className="slant bg-app-accent px-6 py-3 font-display text-lg font-bold uppercase leading-none text-app-bg transition-colors hover:bg-[#5cffb0] focus-visible:bg-white focus-visible:outline-none"
          >
            Descargar
          </a>
        </div>
      </Container>
    </nav>
  );
}
