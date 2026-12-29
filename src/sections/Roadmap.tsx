import Container from '../components/ui/Container';
import Reveal from '../components/ui/Reveal';
import SectionHeading from '../components/ui/SectionHeading';
import { MARK_PATH, MARK_VIEWBOX } from '../lib/brandMark';
import { ROADMAP } from '../data/roadmap';

/** Kept apart from FeatureGrid on purpose: these are announced, not shipped. */
export default function Roadmap() {
  return (
    <section className="pb-[72px] lg:pb-28">
      <Container>
        <SectionHeading>Se viene</SectionHeading>
        <div className="mt-9 grid gap-5 md:grid-cols-[3fr_2fr]">
          {ROADMAP.map((item, i) => (
            <Reveal
              key={item.title}
              className={`relative overflow-hidden rounded-2xl p-6 lg:p-8 ${i === 0 ? 'bg-[#0b3b25]' : 'bg-app-surface'}`}
            >
              {i === 0 && (
                <svg
                  viewBox={MARK_VIEWBOX}
                  className="absolute -right-[330px] -top-5 h-[calc(100%+60px)] w-auto max-w-none fill-app-accent opacity-[0.12]"
                  aria-hidden="true"
                >
                  <path d={MARK_PATH} />
                </svg>
              )}
              <div className="relative">
                <p className="text-[15px] font-semibold text-app-accent">{item.status}</p>
                <h3 className="mb-2.5 mt-2 font-display text-[32px] font-bold leading-[1.1] text-app-text">{item.title}</h3>
                <p className="text-[17px] leading-relaxed text-app-body">{item.description}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </Container>
    </section>
  );
}
