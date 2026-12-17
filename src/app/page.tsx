import Footer from '@/components/layout/footer';
import Navbar from '@/components/layout/navbar';
import About from '@/components/sections/about';
import Contact from '@/components/sections/contact';
import Experience from '@/components/sections/experience';
import Hero from '@/components/sections/hero';
import Projects from '@/components/sections/projects';
import Technologies from '@/components/sections/technologies';

import { getProfile, getExperience, getProjects, getTechnologies } from '@/lib/data';

export default async function Home() {
  const [profile, experiences, projects, technologies] = await Promise.all([
    getProfile(),
    getExperience(),
    getProjects(),
    getTechnologies(),
  ]);

  return (
    <div className="flex min-h-full flex-1 flex-col">
      <Navbar />
      <main className="flex-1">
        <Hero profile={profile} />
        <About profile={profile} />
        <Experience experiences={experiences} />
        <Projects projects={projects} />
        <Technologies technologies={technologies} />
        <Contact />
      </main>
      <Footer />
    </div>
  );
}
