import Container from '../components/ui/Container';
import Reveal from '../components/ui/Reveal';
import SectionHeading from '../components/ui/SectionHeading';
import StepVisual from '../components/StepVisual';
import { HOW_IT_WORKS } from '../data/howItWorks';

export default function HowItWorks() {
  return (
    <section id="como-funciona" className="py-[72px] lg:py-28">
      <Container>
        <SectionHeading>Cómo funciona</SectionHeading>
        <ol className="mt-10 grid grid-cols-1 gap-x-6 gap-y-11 sm:grid-cols-2 lg:mt-[52px] xl:grid-cols-4">
          {HOW_IT_WORKS.map((step) => (
            <li key={step.number}>
              <Reveal>
                <StepVisual step={step.number} />
                <h3 className="mb-2 mt-6 font-display text-[26px] font-bold leading-[1.1] text-app-text">{step.title}</h3>
                <p className="leading-relaxed text-app-body">{step.description}</p>
              </Reveal>
            </li>
          ))}
        </ol>
      </Container>
    </section>
  );
}
