import Footer from '@/components/layout/footer';
import Navbar from '@/components/layout/navbar';
import About from '@/components/sections/about';
import Contact from '@/components/sections/contact';
import Experience from '@/components/sections/experience';
import Hero from '@/components/sections/hero';
import Projects from '@/components/sections/projects';
import Technologies from '@/components/sections/technologies';

export default function Home() {
  return (
    <div>
      <Navbar />
      <Hero />
      <About />
      <Technologies />
      <Experience />
      <Projects />
      <Contact />
      <Footer />
    </div>
  );
}
