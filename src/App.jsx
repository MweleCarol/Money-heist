import { useEffect } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import Cursor from './components/Cursor';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import Story from './components/Story';
import Characters from './components/Characters';
import HeistSection from './components/HeistSection';

gsap.registerPlugin(ScrollTrigger);

function App() {
  useEffect(() => {
    gsap.to('.scroll-progress', {
      scaleX: 1,
      ease: 'none',
      scrollTrigger: {
        scrub: 0.3,
        start: 'top top',
        end: 'bottom bottom',
      }
    });
  }, []);

  return (
    <div className="noise">
      <Cursor />

      <div
        className="scroll-progress fixed top-0 left-0 right-0 h-0.5 z-[100] origin-left"
        style={{
          background: 'linear-gradient(90deg, #C8102E, #D4AF37)',
          transform: 'scaleX(0)'
        }}
      />

      <Navbar />

      <main>
        <Hero />
        <Story />
        <Characters />
        <HeistSection />
      </main>
    </div>
  );
}

export default App;
