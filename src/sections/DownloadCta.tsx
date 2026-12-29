import Container from '../components/ui/Container';
import StoreButtons from '../components/StoreButtons';
import teamPhoto from '../assets/closing-team.webp';

// The speech bubble baked into the photo, as a share of its size. It is drawn a
// second time without the slanted cut so it can stick out over the green band.
const BUBBLE_CLIP = 'polygon(5.4% 25.9%, 24.4% 25.9%, 21.9% 37.9%, 3% 37.9%)';

export default function DownloadCta() {
  return (
    <section id="descargar" className="relative overflow-hidden bg-app-accent">
      <Container className="relative z-10 pb-7 pt-14 xl:flex xl:min-h-[480px] xl:items-center xl:py-14">
        <div className="flex flex-col items-start gap-8">
          <h2 className="font-display text-[40px] font-extrabold uppercase italic leading-[0.95] text-app-bg sm:text-[clamp(44px,5.2vw,68px)]">
            Encontrá
            <br />
            tu nivel real
          </h2>
          <StoreButtons variant="dark" />
        </div>
      </Container>
      <div className="relative aspect-video w-full xl:absolute xl:inset-y-0 xl:right-[-60px] xl:w-auto">
        <img
          src={teamPhoto}
          alt="Cinco jugadores con ropa de FULLBO"
          width={1916}
          height={1076}
          loading="lazy"
          className="absolute inset-0 h-full w-full [clip-path:polygon(0_9%,100%_0,100%_100%,0_100%)] xl:[clip-path:polygon(120px_0,100%_0,100%_100%,0_100%)]"
        />
        <img
          src={teamPhoto}
          alt=""
          width={1916}
          height={1076}
          loading="lazy"
          style={{ clipPath: BUBBLE_CLIP }}
          className="absolute inset-0 h-full w-full"
        />
      </div>
    </section>
  );
}
