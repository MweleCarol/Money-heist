import { useEffect, useRef } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { motion, useInView } from 'framer-motion';

gsap.registerPlugin(ScrollTrigger);

export default function HeistSection() {
  const sectionRef = useRef(null);
  const inView = useInView(sectionRef, { once: true, margin: '-100px' });

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.to('.heist-parallax', {
        y: -60,
        scrollTrigger: {
          trigger: sectionRef.current,
          start: 'top bottom',
          end: 'bottom top',
          scrub: 2
        }
      });

      // Glitch effect on text
      const glitch = () => {
        gsap.to('.glitch-text', {
          skewX: () => Math.random() * 6 - 3,
          x: () => Math.random() * 8 - 4,
          duration: 0.05,
          onComplete: () => {
            gsap.to('.glitch-text', { skewX: 0, x: 0, duration: 0.05 });
          }
        });
      };
      const interval = setInterval(glitch, 3000);
      return () => clearInterval(interval);
    });

    return () => ctx.revert();
  }, []);

  const phases = [
    { phase: 'Phase 1', title: 'Infiltrate', icon: '🎭', desc: 'Blend in. Trust no one. The mask is your face.' },
    { phase: 'Phase 2', title: 'Execute', icon: '💰', desc: 'Print. Stall. Negotiate. Never break the plan.' },
    { phase: 'Phase 3', title: 'Escape', icon: '🚁', desc: 'Every detail calculated. Every risk accounted for.' },
  ];

  return (
    <section
      ref={sectionRef}
      className="relative py-32 px-8 lg:px-20 overflow-hidden bg-[#080808]"
      id="heist"
    >
      {/* Dramatic red background splash */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-[#C8102E] rounded-full blur-[180px] opacity-[0.07]" />
      </div>

      <div className="heist-parallax absolute -top-20 left-0 right-0 pointer-events-none select-none text-center">
        <span className="font-bebas text-[25vw] text-white opacity-[0.02]">PLAN</span>
      </div>

      <div className="max-w-7xl mx-auto">

        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.7 }}
          className="text-center mb-24"
        >
          <span className="font-special text-[#C8102E] text-xs tracking-[0.5em] uppercase block mb-4">
            The Blueprint
          </span>
          <h2 className="glitch-text font-bebas text-[8vw] lg:text-8xl leading-none text-[#f5f0e8]">
            THE PERFECT <span className="text-[#C8102E]">CRIME</span>
          </h2>
        </motion.div>

        {/* Phases */}
        <div className="grid md:grid-cols-3 gap-1 mb-24">
          {phases.map((p, i) => (
            <motion.div
              key={p.phase}
              initial={{ opacity: 0, y: 40 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ delay: 0.2 + i * 0.15, duration: 0.7 }}
              className="relative p-8 border border-[#1a1a1a] hover:border-[#C8102E]/30 transition-colors duration-500 group"
              data-hover
            >
              {/* Number bg */}
              <div className="absolute top-4 right-4 font-bebas text-7xl text-[#C8102E] opacity-5 group-hover:opacity-10 transition-opacity">
                {i + 1}
              </div>

              <div className="text-4xl mb-4">{p.icon}</div>
              <div className="font-special text-[#C8102E] text-xs tracking-[0.3em] uppercase mb-2">{p.phase}</div>
              <h3 className="font-bebas text-4xl text-[#f5f0e8] mb-3 tracking-wider">{p.title}</h3>
              <p className="font-crimson text-[#666] text-base italic">{p.desc}</p>

              {/* Bottom line animation */}
              <div className="absolute bottom-0 left-0 h-px w-0 bg-[#C8102E] transition-all duration-500 group-hover:w-full" />
            </motion.div>
          ))}
        </div>

        {/* Big CTA */}
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          animate={inView ? { opacity: 1, scale: 1 } : {}}
          transition={{ delay: 0.6, duration: 0.8 }}
          className="relative text-center py-20 border border-[#1a1a1a] overflow-hidden"
        >
          {/* Background pattern */}
          <div
            className="absolute inset-0 opacity-5"
            style={{
              backgroundImage: 'repeating-linear-gradient(45deg, #C8102E 0, #C8102E 1px, transparent 0, transparent 50%)',
              backgroundSize: '20px 20px',
            }}
          />

          <div className="relative z-10">
            <div className="font-special text-[#C8102E] text-sm tracking-[0.5em] uppercase mb-6">
              ★ &nbsp; Now Streaming &nbsp; ★
            </div>

            <h3 className="font-bebas text-[6vw] lg:text-7xl text-[#f5f0e8] leading-none mb-6">
              JOIN THE<br />
              <span className="text-[#C8102E]">REVOLUTION</span>
            </h3>

            <p className="font-crimson text-[#666] text-xl italic mb-10 max-w-lg mx-auto">
              The red suit. The mask. The heist that changed everything.
            </p>

            <div className="flex items-center justify-center gap-4 flex-wrap">
              <button
                data-hover
                className="bg-[#C8102E] text-white font-oswald text-sm tracking-[0.2em] uppercase px-10 py-4 hover:bg-[#a00e25] transition-colors duration-300 flex items-center gap-3"
              >
                <span>▶</span> Watch on Netflix
              </button>
              <button
                data-hover
                className="border border-[#D4AF37] text-[#D4AF37] font-oswald text-sm tracking-[0.2em] uppercase px-10 py-4 hover:bg-[#D4AF37] hover:text-black transition-all duration-300"
              >
                Official Trailer
              </button>
            </div>
          </div>
        </motion.div>
      </div>

      {/* Footer note */}
      <div className="mt-20 flex items-center justify-center gap-6 text-center">
        <div className="h-px w-20 bg-[#1a1a1a]" />
        <p className="font-special text-xs text-[#333] tracking-[0.3em] uppercase">
          La Casa de Papel · Created by Álex Pina · © Netflix 2017–2021
        </p>
        <div className="h-px w-20 bg-[#1a1a1a]" />
      </div>
    </section>
  );
}
