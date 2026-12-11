import A from '@/components/sections/A';
import Navigation from '@/components/sections/Navigation';
import Opening from '@/components/sections/Opening';
import Season from '@/components/sections/Season';
import Work from '@/components/sections/Work';
import Dusk from '@/components/sections/Dusk';
import Standing from '@/components/sections/Standing';
import Events from '@/components/sections/Events';
import Growers from '@/components/sections/Growers';
import School from '@/components/sections/School';
import Notes from '@/components/sections/Notes';
import Faq from '@/components/sections/Faq';
import Contact from '@/components/sections/Contact';
import Footer from '@/components/sections/Footer';
import Motion from '@/components/Motion';

export default function Page() {
  return (
    <>
      <A />
      <Navigation />
      <main id="main">
        <Opening />
        <Season />
        <Work />
        <Dusk />
        <Standing />
        <Events />
        <Growers />
        <School />
        <Notes />
        <Faq />
        <Contact />
      </main>
      <Footer />
      <Motion />
    </>
  );
}
