import { SiteHeader } from '../components/layout/SiteHeader';
import { StorySection } from '../components/sections/StorySection';
import { ManifestoSection } from '../components/sections/ManifestoSection';
import { AboutSection } from '../components/sections/AboutSection';
import { PaletteSection } from '../components/sections/PaletteSection';
import { ContactSection } from '../components/sections/ContactSection';
import { Footer } from '../components/sections/Footer';
import { ProjectsSection } from '../features/projects/ProjectsSection';
import { MotionRuntime } from '../features/motion/MotionRuntime';
export default function PortfolioPage() {
  return (
    <>
      <a className="skip-link" href="#work">
        Skip to selected work
      </a>
      <div className="reading-progress" aria-hidden="true" />
      <div className="grain" aria-hidden="true" />
      <SiteHeader />
      <main>
        <StorySection />
        <ManifestoSection />
        <ProjectsSection />
        <AboutSection />
        <PaletteSection />
        <ContactSection />
      </main>
      <Footer />
      <MotionRuntime />
    </>
  );
}
