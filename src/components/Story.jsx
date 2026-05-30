import { useEffect, useRef } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { motion, useInView } from 'framer-motion';

gsap.registerPlugin(ScrollTrigger);

const stats = [
  { value: '65M+', label: 'Viewers Worldwide', icon: '👁' },
  { value: '#1', label: 'Non-English Netflix Show', icon: '🏆' },
  { value: '2017', label: 'Year Released', icon: '📅' },
  { value: '5', label: 'Part Series', icon: '🎬' },
];

export default function Story() {
  const sectionRef = useRef(null);
  const textRef = useRef(null);
  const inView = useInView(sectionRef, { once: true, margin: '-100px' });

  useEffect(() => {
    const ctx = gsap.context(() => {
      // Parallax text
      gsap.to('.story-bg-text', {
        y: 80,
        scrollTrigger: {
          trigger: sectionRef.current,
          start: 'top bottom',
          end: 'bottom top',
          scrub: 1.5,
        }
      });

      // Stats counter animation
      gsap.from('.stat-item', {
        y: 60,
        opacity: 0,
        stagger: 0.12,
        duration: 0.8,
        ease: 'power3.out',
        scrollTrigger: {
          trigger: '.stats-grid',
          start: 'top 80%',
        }
      });

      // Horizontal line expand
      gsap.from('.expand-line', {
        scaleX: 0,
        transformOrigin: 'left',
        duration: 1.2,
        ease: 'expo.out',
        scrollTrigger: {
          trigger: '.expand-line',
          start: 'top 85%',
        }
      });
    });

    return () => ctx.revert();
  }, []);

  const paragraphs = [
    "An anonymous criminal mastermind known only as The Professor recruits a team of eight thieves with nothing to lose. Their mission: to pull off the greatest heist in history.",
    "They take hostages inside the Royal Mint of Spain and lock themselves in — while The Professor masterminds everything from outside. Each member of the crew is named after a city: Tokyo, Berlin, Nairobi, Moscow, Denver, Oslo, Helsinki, and Rio.",
    "What began as a calculated robbery becomes a cultural phenomenon — the red jumpsuits and Dali masks transforming into symbols of resistance and rebellion worldwide."
  ];

  return (
    <section
      ref={sectionRef}
      className="relative py-32 px-8 lg:px-20 overflow-hidden bg-[#0a0a0a]"
      id="story"
    >
      {/* Bg text parallax */}
      <div className="story-bg-text absolute -bottom-10 right-0 pointer-events-none select-none overflow-hidden">
        <span className="font-bebas text-[18vw] text-white opacity-[0.025] whitespace-nowrap">
          HEIST
        </span>
      </div>

      {/* Left accent bar */}
      <div className="absolute left-0 top-32 bottom-32 w-0.5 bg-gradient-to-b from-transparent via-[#C8102E] to-transparent opacity-40" />

      <div className="max-w-7xl mx-auto grid lg:grid-cols-2 gap-20 items-center">

        {/* Left: Story text */}
        <div>
          {/* Section header */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.7 }}
            className="mb-10"
          >
            <div className="flex items-center gap-4 mb-4">
              <div className="expand-line h-px w-16 bg-gradient-to-r from-[#C8102E] to-[#D4AF37]" />
              <span className="font-special text-[#C8102E] text-xs tracking-[0.4em] uppercase">The Premise</span>
            </div>
            <h2 className="font-bebas text-[7vw] lg:text-7xl leading-none text-[#f5f0e8]">
              THE PLAN<br />
              <span style={{ WebkitTextStroke: '1.5px #C8102E', color: 'transparent' }}>WAS PERFECT</span>
            </h2>
          </motion.div>

          {/* Paragraphs */}
          <div ref={textRef} className="space-y-6">
            {paragraphs.map((p, i) => (
              <motion.p
                key={i}
                initial={{ opacity: 0, y: 20 }}
                animate={inView ? { opacity: 1, y: 0 } : {}}
                transition={{ delay: 0.3 + i * 0.15, duration: 0.7 }}
                className="font-crimson text-lg text-[#888] leading-relaxed"
              >
                {i === 0 && <span className="text-[#C8102E] font-semibold">A</span>}
                {i !== 0 && p.charAt(0)}
                {i === 0 ? p.slice(1) : p.slice(1)}
              </motion.p>
            ))}
          </div>

          {/* Quote */}
          <motion.blockquote
            initial={{ opacity: 0, x: -20 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ delay: 0.8, duration: 0.7 }}
            className="mt-10 pl-6 border-l-2 border-[#D4AF37]"
          >
            <p className="font-crimson text-xl italic text-[#f5f0e8]/80 leading-relaxed">
              "They wanted to end me. But they just kept writing my legend."
            </p>
            <cite className="block mt-2 font-special text-xs text-[#D4AF37] tracking-[0.3em] uppercase not-italic">
              — The Professor
            </cite>
          </motion.blockquote>
        </div>

        {/* Right: Visual panel */}
        <div className="relative">
          {/* Seasons timeline */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ delay: 0.4, duration: 0.8 }}
            className="relative"
          >
            <div className="font-special text-xs text-[#555] tracking-[0.3em] uppercase mb-8">
              Story Arc
            </div>

            {[
              { part: 'Part 1 & 2', title: 'The Mint Heist', desc: 'Royal Mint of Spain. 11 days. €984 million.', color: '#C8102E' },
              { part: 'Part 3 & 4', title: 'The Bank of Spain', desc: 'Bigger target. Higher stakes. Personal vendettas.', color: '#D4AF37' },
              { part: 'Part 5', title: 'The Finale', desc: 'Everything ends. No one escapes unscathed.', color: '#f5f0e8' },
            ].map((item, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, x: 20 }}
                animate={inView ? { opacity: 1, x: 0 } : {}}
                transition={{ delay: 0.5 + i * 0.15, duration: 0.6 }}
                className="flex gap-6 mb-8 group"
                data-hover
              >
                <div className="flex flex-col items-center">
                  <div
                    className="w-3 h-3 rounded-full border-2 mt-1 flex-shrink-0 transition-transform duration-300 group-hover:scale-150"
                    style={{ borderColor: item.color, backgroundColor: 'transparent' }}
                  />
                  {i < 2 && <div className="w-px flex-1 mt-2" style={{ background: `linear-gradient(to bottom, ${item.color}40, transparent)` }} />}
                </div>
                <div className="pb-4">
                  <div className="font-special text-xs tracking-[0.3em] uppercase mb-1" style={{ color: item.color }}>
                    {item.part}
                  </div>
                  <div className="font-bebas text-2xl text-[#f5f0e8] tracking-wider mb-1">{item.title}</div>
                  <div className="font-crimson text-sm text-[#666] italic">{item.desc}</div>
                </div>
              </motion.div>
            ))}
          </motion.div>

          {/* Stats grid */}
          <div className="stats-grid grid grid-cols-2 gap-4 mt-4">
            {stats.map((s, i) => (
              <div
                key={i}
                className="stat-item border border-[#1e1e1e] p-5 hover:border-[#C8102E]/40 transition-colors duration-300 group"
                data-hover
              >
                <div className="text-2xl mb-2">{s.icon}</div>
                <div className="font-bebas text-3xl text-[#D4AF37] group-hover:text-[#C8102E] transition-colors">
                  {s.value}
                </div>
                <div className="font-special text-xs text-[#555] tracking-widest uppercase mt-1">
                  {s.label}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
