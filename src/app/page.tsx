import About from '@/components/About/About';
import Contact from '@/components/Contact/Contact';
import Education from '@/components/Education/Education';
import Experience from '@/components/Experience/Experience';
import Hero from '@/components/Hero/Hero';
import Projects from '@/components/Projects/Projects';
import Skills from '@/components/Skills/Skills';
import { getLiveStats } from '@/lib/stats';

export default async function HomePage() {
  const stats = await getLiveStats();

  return (
    <main id="main">
      <Hero stats={stats} />
      <About />
      <Experience />
      <Projects />
      <Skills leetcode={stats.leetcode} />
      <Education />
      <Contact />
    </main>
  );
}
