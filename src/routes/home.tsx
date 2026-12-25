import { About } from '~/components/sections/About';
import { Automations } from '~/components/sections/Automations';
import { CaseStudies } from '~/components/sections/CaseStudies';
import { ContactSection } from '~/components/sections/ContactSection';
import { ExperienceTimeline } from '~/components/sections/ExperienceTimeline';
import { GitHubSection } from '~/components/sections/GitHubSection';
import { Hero } from '~/components/sections/Hero';
import { Products } from '~/components/sections/Products';
import { Projects } from '~/components/sections/Projects';
import { Skills } from '~/components/sections/Skills';
import { site } from '~/data/site';
import { pageMeta, personSchema } from '~/utils/meta';

export const meta = () =>
  pageMeta({
    title: site.title,
    description: site.description,
    path: '',
    type: 'profile',
    structuredData: {
      '@context': 'https://schema.org',
      '@type': 'ProfilePage',
      mainEntity: personSchema(),
    },
  });

export default function Home() {
  return (
    <div data-page="home">
      <Hero />
      <About />
      <Skills />
      <ExperienceTimeline />
      <Products />
      <Automations />
      <Projects />
      <CaseStudies />
      <GitHubSection />
      <ContactSection />
    </div>
  );
}
