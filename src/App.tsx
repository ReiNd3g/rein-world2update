import Loader from '@/components/Loader';
import CustomCursor from '@/components/CustomCursor';
import Navigation from '@/components/Navigation';
import Hero from '@/components/Hero';
import Intro from '@/components/Intro';
import WorldsIntro from '@/components/WorldsIntro';
import WorldGraphic from '@/components/worlds/WorldGraphic';
import WorldWeb from '@/components/worlds/WorldWeb';
import WorldFashion from '@/components/worlds/WorldFashion';
import WorldVisuals from '@/components/worlds/WorldVisuals';
import WorldMusic from '@/components/worlds/WorldMusic';
import WorldVideo from '@/components/worlds/WorldVideo';
import Transition from '@/components/Transition';
import About from '@/components/About';
import Contact from '@/components/Contact';
import Footer from '@/components/Footer';
import { worlds } from '@/data/content';

function App() {
  return (
    <>
      <Loader />
      <CustomCursor />
      <div className="noise-overlay" />

      <Navigation />

      <main className="relative z-10">
        {/* ENTER */}
        <Hero />

        {/* WHO IS THIS PERSON? */}
        <Intro />

        {/* A CREATIVE UNIVERSE */}
        <WorldsIntro />

        {/* The six creative worlds with cinematic transitions */}
        <WorldGraphic />
        <Transition text={worlds[0].transition} accent={worlds[0].accent} />

        <WorldWeb />
        <Transition text={worlds[1].transition} accent={worlds[1].accent} />

        <WorldFashion />
        <Transition text={worlds[2].transition} accent={worlds[2].accent} />

        <WorldVisuals />
        <Transition text={worlds[3].transition} accent={worlds[3].accent} />

        <WorldMusic />
        <Transition text={worlds[4].transition} accent={worlds[4].accent} />

        <WorldVideo />

        {/* THE PERSON BEHIND THEM */}
        <About />

        {/* LET'S CONNECT */}
        <Contact />
      </main>

      <Footer />
    </>
  );
}

export default App;