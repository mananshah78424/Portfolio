import AboutMe from '@/components/AboutMe';
import Footer from '@/components/Footer';
import Introduction from '@/components/Introduction';
import Lens from '@/components/Lens';
import Projects from '@/components/Projects';
import WorkExperience from '@/components/WorkExperience';

export default function Home() {
  return (
    <div className="mx-auto max-w-3xl px-4 py-10 text-base">
      <Introduction />
      <main>
        <AboutMe />
        <WorkExperience />
        <Projects />
        <Lens />
      </main>
      <Footer />
    </div>
  );
}
