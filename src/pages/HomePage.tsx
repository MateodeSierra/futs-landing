import { useEffect } from 'react';
import Navbar from '../sections/Navbar';
import Hero from '../sections/Hero';
import HowItWorks from '../sections/HowItWorks';
import RanksSection from '../sections/RanksSection';
import FeatureGrid from '../sections/FeatureGrid';
import Roadmap from '../sections/Roadmap';
import DownloadCta from '../sections/DownloadCta';
import Footer from '../sections/Footer';

export default function HomePage() {
  // Coming from a legal page, the browser looks for the #section before React has rendered it.
  useEffect(() => {
    const id = window.location.hash.slice(1);
    if (id) document.getElementById(id)?.scrollIntoView();
  }, []);

  return (
    <div className="min-h-screen bg-app-bg">
      <Navbar />
      <Hero />
      <HowItWorks />
      <RanksSection />
      <FeatureGrid />
      <Roadmap />
      <DownloadCta />
      <Footer />
    </div>
  );
}
