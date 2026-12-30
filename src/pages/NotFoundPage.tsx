import Navbar from '../sections/Navbar';
import Footer from '../sections/Footer';
import Container from '../components/ui/Container';
import Button from '../components/ui/Button';

export default function NotFoundPage() {
  return (
    <div className="flex min-h-screen flex-col bg-app-bg">
      <Navbar />
      <main className="flex flex-1 items-center">
        <Container className="flex flex-col items-start py-20">
          <h1 className="font-display text-[clamp(52px,14vw,110px)] font-extrabold uppercase italic leading-[0.88] text-app-text">
            Esta página <span className="block text-app-accent">no existe</span>
          </h1>
          <p className="mb-8 mt-5 max-w-[440px] text-lg leading-relaxed text-app-body">
            Puede que el link esté incompleto o mal copiado.
          </p>
          <Button href="/">Ir al inicio</Button>
        </Container>
      </main>
      <Footer />
    </div>
  );
}
