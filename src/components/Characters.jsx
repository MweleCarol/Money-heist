import { useEffect, useRef, useState } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { motion, useInView } from 'framer-motion';

gsap.registerPlugin(ScrollTrigger);

const characters = [
  {
    name: 'The Professor',
    realName: 'Sergio Marquina',
    city: 'The Mastermind',
    role: 'Leader / Architect',
    desc: 'Cold, calculated, brilliant. Every contingency planned. He never enters the heist — he IS the heist.',
    color: '#8B0000',
    accent: '#C8102E',
    img: 'https://images.hindustantimes.com/img/2021/09/07/1600x900/4a938230-0ff4-11ec-a36f-3d0dd4efdef7_1631030814013.jpg',
    trait: 'IQ: Unmeasurable',
  },
  {
    name: 'Tokyo',
    realName: 'Silene Oliveira',
    city: 'Tokyo',
    role: 'Thief / Narrator',
    desc: 'Impulsive, passionate, fearless. Her voice carries the story. Her heart drives the chaos.',
    color: '#8B0000',
    accent: '#C8102E',
    img: 'https://static.wikia.nocookie.net/money-heist/images/d/dd/MH_Part_3_Tokyo.jpg/revision/latest/scale-to-width-down/250?cb=20200313172009',
    trait: 'Risk Level: Maximum',
  },
  {
    name: 'Berlin',
    realName: 'Andrés de Fonollosa',
    city: 'Berlin',
    role: 'Second in Command',
    desc: 'Ruthless, aristocratic, cruel with elegance. He rules inside the Mint with iron authority.',
    color: '#4a3000',
    accent: '#D4AF37',
    img: 'https://upload.wikimedia.org/wikipedia/en/4/45/Berlin_%28Money_Heist%29.jpg',
    trait: 'Morality: Grey',
  },
  {
    name: 'Nairobi',
    realName: 'Ágata Jiménez',
    city: 'Nairobi',
    role: 'Forgery Expert',
    desc: 'Fierce, warm, brilliant with a printer. She leads the printing operation and commands loyalty.',
    color: '#003a1a',
    accent: '#00c853',
    img: 'https://static.wikia.nocookie.net/money-heist/images/e/e2/MH_Part_3_Nairobi_Mask.jpg/revision/latest/scale-to-width-down/250?cb=20200313171656',
    trait: 'Specialty: Counterfeit',
  },
  {
    name: 'Denver',
    realName: 'Daniel Ramos',
    city: 'Denver',
    role: 'Muscle / Heart',
    desc: 'Loud, charismatic, surprisingly tender. His distinctive laugh and love story add humanity.',
    color: '#1a0a00',
    accent: '#ff6d00',
    img: 'https://i.pinimg.com/736x/fb/34/a3/fb34a3e993f9c79a6431719480505416.jpg',
    trait: 'Laugh: Unmistakable',
  },
  {
    name: 'Rio',
    realName: 'Aníbal Cortés',
    city: 'Rio',
    role: 'Tech Expert',
    desc: 'Young, idealistic, the youngest of the crew. His love for Tokyo reshapes the entire mission.',
    color: '#00203a',
    accent: '#0091ea',
    img: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQGvKKKs1sMjYVKCD0Igj2BZ0WYVkAIiyLoIw&s',
    trait: 'Age: Youngest',
  },
];

export default function Characters() {
  const sectionRef = useRef(null);
  const inView = useInView(sectionRef, { once: true, margin: '-80px' });
  const [active, setActive] = useState(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.from('.char-card', {
        y: 80,
        opacity: 0,
        stagger: 0.1,
        duration: 0.7,
        ease: 'power3.out',
        scrollTrigger: {
          trigger: '.chars-grid',
          start: 'top 80%',
        }
      });

      // Scanline animation on cards
      gsap.to('.scan-line', {
        y: '100%',
        duration: 2,
        repeat: -1,
        ease: 'none',
        stagger: 0.3
      });
    });

    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={sectionRef}
      className="relative py-32 px-8 lg:px-20 overflow-hidden"
      style={{ background: 'linear-gradient(to bottom, #0a0a0a, #0d0d0d)' }}
      id="characters"
    >
      {/* Background accent */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-px h-32 bg-gradient-to-b from-[#C8102E]/60 to-transparent" />

      <div className="max-w-7xl mx-auto">

        {/* Section header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.7 }}
          className="text-center mb-20"
        >
          <div className="flex items-center justify-center gap-4 mb-4">
            <div className="h-px w-16 bg-gradient-to-r from-transparent to-[#C8102E]" />
            <span className="font-special text-[#C8102E] text-xs tracking-[0.4em] uppercase">The Crew</span>
            <div className="h-px w-16 bg-gradient-to-l from-transparent to-[#C8102E]" />
          </div>
          <h2 className="font-bebas text-[8vw] lg:text-8xl text-[#f5f0e8] leading-none">
            MEET THE <span className="text-[#C8102E]">THIEVES</span>
          </h2>
          <p className="font-crimson text-[#666] text-lg mt-4 italic max-w-xl mx-auto">
            Named after cities. Wanted by nations. Remembered by history.
          </p>
        </motion.div>

        {/* Characters Grid */}
        <div className="chars-grid grid grid-cols-2 md:grid-cols-3 gap-4 lg:gap-6">
          {characters.map((char, i) => (
            <motion.div
              key={char.name}
              className="char-card relative overflow-hidden group"
              style={{ aspectRatio: '3/4' }}
              onMouseEnter={() => setActive(i)}
              onMouseLeave={() => setActive(null)}
              data-hover
              whileHover={{ y: -6 }}
              transition={{ duration: 0.3 }}
            >
              {/* Image */}
              <img
                src={char.img}
                alt={char.name}
                className="absolute inset-0 w-full h-full object-cover object-top transition-transform duration-700 group-hover:scale-110"
                style={{ filter: 'grayscale(30%) contrast(1.1)' }}
              />

              {/* Color overlay */}
              <div
                className="absolute inset-0 opacity-30 mix-blend-multiply transition-opacity duration-300 group-hover:opacity-20"
                style={{ background: char.color }}
              />

              {/* Gradient overlay */}
              <div className="absolute inset-0 bg-gradient-to-t from-black via-black/30 to-transparent" />

              {/* Scanline */}
              <div
                className="scan-line absolute left-0 right-0 h-16 pointer-events-none opacity-0 group-hover:opacity-100"
                style={{
                  background: `linear-gradient(to bottom, transparent, ${char.accent}15, transparent)`,
                  top: 0
                }}
              />

              {/* Content */}
              <div className="absolute inset-0 p-5 flex flex-col justify-end">
                {/* City badge */}
                <div
                  className="inline-flex self-start mb-3 px-2 py-0.5 text-xs font-special tracking-[0.25em] uppercase transition-all duration-300"
                  style={{ color: char.accent, borderBottom: `1px solid ${char.accent}50` }}
                >
                  {char.city}
                </div>

                <h3 className="font-bebas text-2xl lg:text-3xl text-white tracking-wider mb-0.5">
                  {char.name}
                </h3>
                <p className="font-special text-xs text-[#888] tracking-widest mb-3">
                  {char.realName}
                </p>

                {/* Role badge */}
                <div className="text-xs font-oswald tracking-widest uppercase text-[#555] mb-2">
                  {char.role}
                </div>

                {/* Description — revealed on hover */}
                <motion.div
                  initial={{ height: 0, opacity: 0 }}
                  animate={active === i ? { height: 'auto', opacity: 1 } : { height: 0, opacity: 0 }}
                  transition={{ duration: 0.35, ease: 'easeOut' }}
                  className="overflow-hidden"
                >
                  <p className="font-crimson text-sm text-[#aaa] italic leading-relaxed mb-3">
                    {char.desc}
                  </p>
                  <div
                    className="text-xs font-special tracking-[0.25em] uppercase"
                    style={{ color: char.accent }}
                  >
                    {char.trait}
                  </div>
                </motion.div>
              </div>

              {/* Border on hover */}
              <div
                className="absolute inset-0 border opacity-0 group-hover:opacity-100 transition-all duration-400 pointer-events-none"
                style={{ borderColor: `${char.accent}40` }}
              />

              {/* Number */}
              <div className="absolute top-4 right-4 font-bebas text-6xl leading-none opacity-10 group-hover:opacity-20 transition-opacity"
                style={{ color: char.accent }}>
                {String(i + 1).padStart(2, '0')}
              </div>
            </motion.div>
          ))}
        </div>

        {/* Bottom banner */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ delay: 0.8, duration: 0.7 }}
          className="mt-20 flex items-center justify-center gap-8 py-8 border-y border-[#1a1a1a]"
        >
          <div className="h-px flex-1 bg-gradient-to-r from-transparent to-[#C8102E]/30" />
          <span className="font-bebas text-xl tracking-[0.5em] text-[#333]">
            BELLA CIAO
          </span>
          <div className="w-3 h-3 rotate-45 border border-[#C8102E] flex-shrink-0" />
          <span className="font-bebas text-xl tracking-[0.5em] text-[#333]">
            BELLA CIAO
          </span>
          <div className="h-px flex-1 bg-gradient-to-l from-transparent to-[#C8102E]/30" />
        </motion.div>
      </div>
    </section>
  );
}
