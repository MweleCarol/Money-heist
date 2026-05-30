import { useEffect, useRef, useState } from 'react';
import { gsap } from 'gsap';
import { motion, AnimatePresence } from 'framer-motion';

export default function Hero() {
  const heroRef = useRef(null);
  const titleRef = useRef(null);
  const subtitleRef = useRef(null);
  const maskContainerRef = useRef(null);
  const [hovered, setHovered] = useState(false);
  const [revealed, setRevealed] = useState(false);

  useEffect(() => {
    const tl = gsap.timeline({ delay: 0.2 });

    // Animate background lines
    tl.fromTo('.hero-line', { scaleX: 0, transformOrigin: 'left' }, {
      scaleX: 1, duration: 1.2, stagger: 0.15, ease: 'power4.out'
    });

    // Title letters
    tl.fromTo(titleRef.current,
      { y: 120, opacity: 0, skewY: 8 },
      { y: 0, opacity: 1, skewY: 0, duration: 1.1, ease: 'expo.out' },
      '-=0.5'
    );

    tl.fromTo(subtitleRef.current,
      { y: 40, opacity: 0 },
      { y: 0, opacity: 1, duration: 0.8, ease: 'power3.out' },
      '-=0.4'
    );

    tl.fromTo(maskContainerRef.current,
      { scale: 0.8, opacity: 0 },
      { scale: 1, opacity: 1, duration: 1, ease: 'back.out(1.4)' },
      '-=0.6'
    );

    tl.fromTo('.hero-cta',
      { y: 30, opacity: 0 },
      { y: 0, opacity: 1, duration: 0.6, stagger: 0.1, ease: 'power2.out' },
      '-=0.3'
    );

    // Floating animation for mask
    gsap.to(maskContainerRef.current, {
      y: -12,
      duration: 3,
      repeat: -1,
      yoyo: true,
      ease: 'sine.inOut',
      delay: 1.5
    });

    // Marquee
    gsap.to('.marquee-track', {
      x: '-50%',
      duration: 20,
      repeat: -1,
      ease: 'none'
    });
  }, []);

  const handleMouseEnter = () => {
    setHovered(true);
    setRevealed(true);
    gsap.to(maskContainerRef.current, { scale: 1.05, duration: 0.4, ease: 'power2.out' });
  };

  const handleMouseLeave = () => {
    setHovered(false);
    gsap.to(maskContainerRef.current, { scale: 1, duration: 0.4, ease: 'power2.out' });
  };

  return (
    <section
      ref={heroRef}
      className="relative min-h-screen flex items-center justify-between overflow-hidden bg-[#0a0a0a] px-8 lg:px-20 pt-24"
      id="hero"
    >
      {/* Animated background lines */}
      {[15, 30, 50, 65, 80].map((top, i) => (
        <div
          key={i}
          className="hero-line absolute left-0 right-0 h-px bg-[#C8102E] opacity-5"
          style={{ top: `${top}%` }}
        />
      ))}

      {/* Big background text */}
      <div className="absolute inset-0 flex items-center justify-center pointer-events-none select-none overflow-hidden">
        <span
          className="font-bebas text-[22vw] text-[#C8102E] opacity-[0.03] whitespace-nowrap tracking-tight"
        >
          BELLA CIAO
        </span>
      </div>

      {/* Red corner accent */}
      <div className="absolute top-0 right-0 w-72 h-72 bg-[#C8102E] opacity-5 blur-[100px] rounded-full" />
      <div className="absolute bottom-0 left-0 w-48 h-48 bg-[#C8102E] opacity-8 blur-[80px] rounded-full" />

      {/* Left Content */}
      <div className="relative z-10 max-w-xl">
        {/* Tag */}
        <motion.div
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: 0.3, duration: 0.6 }}
          className="flex items-center gap-3 mb-8"
        >
          <div className="h-px w-12 bg-[#C8102E]" />
          <span className="font-special text-[#C8102E] text-xs tracking-[0.35em] uppercase">
            Netflix Original Series
          </span>
        </motion.div>

        {/* Main Title */}
        <div className="overflow-hidden mb-2">
          <h1
            ref={titleRef}
            className="font-bebas text-[13vw] lg:text-[9vw] leading-none tracking-tight text-[#f5f0e8]"
          >
            MONEY
          </h1>
        </div>
        <div className="overflow-hidden">
          <h1
            className="font-bebas text-[13vw] lg:text-[9vw] leading-none tracking-tight"
            style={{ WebkitTextStroke: '2px #C8102E', color: 'transparent' }}
          >
            HEIST
          </h1>
        </div>

        <div ref={subtitleRef} className="mt-6 mb-10">
          <p className="font-crimson text-lg text-[#888] leading-relaxed italic max-w-md">
            A criminal mastermind. An impossible heist. A red jumpsuit that became a revolution.
          </p>
          <p className="font-special text-[#D4AF37] text-sm tracking-wider mt-3">
            — La Casa de Papel
          </p>
        </div>

        {/* CTA Buttons */}
        <div className="flex items-center gap-4 flex-wrap">
          <button
            data-hover
            className="hero-cta flex items-center gap-3 bg-[#C8102E] text-white font-oswald text-sm tracking-[0.15em] uppercase px-8 py-4 hover:bg-[#8B0000] transition-all duration-300 relative overflow-hidden group"
          >
            <span className="relative z-10">▶ Watch Trailer</span>
            <span className="absolute inset-0 bg-white opacity-0 group-hover:opacity-10 transition-opacity duration-300" />
          </button>
          <button
            data-hover
            className="hero-cta flex items-center gap-2 border border-[#888]/50 text-[#888] font-oswald text-sm tracking-[0.15em] uppercase px-7 py-4 hover:border-[#f5f0e8] hover:text-[#f5f0e8] transition-all duration-300"
          >
            Explore Story
          </button>
        </div>

        {/* Stats */}
        <div className="hero-cta flex items-center gap-8 mt-12 pt-8 border-t border-[#222]">
          {[['5', 'Seasons'], ['67', 'Episodes'], ['94%', 'Rating']].map(([num, label]) => (
            <div key={label}>
              <div className="font-bebas text-3xl text-[#D4AF37]">{num}</div>
              <div className="text-xs tracking-[0.2em] text-[#555] uppercase">{label}</div>
            </div>
          ))}
        </div>
      </div>

      {/* Right: Mask Image with Hover Reveal */}
      <div className="relative z-10 flex-shrink-0 hidden lg:block">
        {/* Hover hint */}
        <AnimatePresence>
          {!revealed && (
            <motion.div
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0 }}
              transition={{ delay: 2, duration: 0.5 }}
              className="absolute -top-8 left-1/2 -translate-x-1/2 whitespace-nowrap text-[#C8102E] text-xs tracking-[0.3em] uppercase font-special"
            >
              ↕ hover to reveal
            </motion.div>
          )}
        </AnimatePresence>

        <div
          ref={maskContainerRef}
          onMouseEnter={handleMouseEnter}
          onMouseLeave={handleMouseLeave}
          data-hover
          className="relative w-[320px] h-[420px] cursor-none"
          style={{ perspective: '800px' }}
        >
          {/* Decorative frame */}
          <div className="absolute -inset-3 border border-[#C8102E]/20 pointer-events-none" />
          <div className="absolute -inset-6 border border-[#C8102E]/10 pointer-events-none" />

          {/* Corner accents */}
          {['-top-3 -left-3', '-top-3 -right-3', '-bottom-3 -left-3', '-bottom-3 -right-3'].map((pos, i) => (
            <div key={i} className={`absolute ${pos} w-4 h-4 pointer-events-none`}>
              <div className="absolute top-0 left-0 w-full h-px bg-[#C8102E]" />
              <div className="absolute top-0 left-0 w-px h-full bg-[#C8102E]" />
            </div>
          ))}

          {/* MASK image */}
          <motion.div
            className="absolute inset-0 overflow-hidden"
            animate={{ opacity: hovered ? 0 : 1 }}
            transition={{ duration: 0.5, ease: 'easeInOut' }}
          >
            <img
              src="https://images.unsplash.com/photo-1627163439134-7a8c47e08208?w=640&q=80"
              alt="Dali Mask"
              className="w-full h-full object-cover grayscale"
              style={{ filter: 'grayscale(100%) contrast(1.1)' }}
            />
            {/* Red overlay */}
            <div className="absolute inset-0 bg-[#C8102E] mix-blend-multiply opacity-25" />
            <div className="absolute bottom-0 left-0 right-0 h-1/3 bg-gradient-to-t from-[#0a0a0a] to-transparent" />

            {/* Mask label */}
            <div className="absolute bottom-6 left-0 right-0 text-center">
              <span className="font-bebas text-3xl text-[#f5f0e8] tracking-[0.3em] opacity-80">
                THE MASK
              </span>
            </div>
          </motion.div>

          {/* PROFESSOR image - revealed on hover */}
          <motion.div
            className="absolute inset-0 overflow-hidden"
            initial={{ opacity: 0, clipPath: 'inset(100% 0 0 0)' }}
            animate={{
              opacity: hovered ? 1 : 0,
              clipPath: hovered ? 'inset(0% 0 0 0)' : 'inset(100% 0 0 0)'
            }}
            transition={{ duration: 0.6, ease: [0.76, 0, 0.24, 1] }}
          >
            <img
              src="https://images.unsplash.com/photo-1492562080023-ab3db95bfbce?w=640&q=80"
              alt="The Professor"
              className="w-full h-full object-cover object-top"
              style={{ filter: 'sepia(20%) contrast(1.05)' }}
            />
            <div className="absolute inset-0 bg-[#8B0000] mix-blend-multiply opacity-15" />
            <div className="absolute bottom-0 left-0 right-0 h-1/2 bg-gradient-to-t from-[#0a0a0a] to-transparent" />

            {/* Professor label */}
            <div className="absolute bottom-6 left-0 right-0 text-center">
              <span className="font-bebas text-3xl text-[#D4AF37] tracking-[0.3em]">
                THE PROFESSOR
              </span>
              <p className="font-special text-xs text-[#888] tracking-widest mt-1">Sergio Marquina</p>
            </div>
          </motion.div>

          {/* Scanline effect */}
          <div
            className="absolute inset-0 pointer-events-none opacity-5"
            style={{
              backgroundImage: 'repeating-linear-gradient(0deg, transparent, transparent 2px, rgba(0,0,0,0.5) 2px, rgba(0,0,0,0.5) 4px)'
            }}
          />

          {/* Glitch on hover */}
          {hovered && (
            <motion.div
              className="absolute inset-0 pointer-events-none mix-blend-screen"
              initial={{ opacity: 0 }}
              animate={{ opacity: [0, 0.08, 0, 0.05, 0] }}
              transition={{ duration: 0.3, times: [0, 0.1, 0.5, 0.7, 1] }}
              style={{ background: 'rgba(200,16,46,0.3)' }}
            />
          )}
        </div>

        {/* Side label */}
        <div className="absolute -right-10 top-1/2 -translate-y-1/2 rotate-90 origin-right">
          <span className="font-special text-xs tracking-[0.4em] text-[#333] uppercase whitespace-nowrap">
            Season 1-5 · 2017–2021
          </span>
        </div>
      </div>

      {/* Bottom marquee */}
      <div className="absolute bottom-0 left-0 right-0 border-t border-[#1a1a1a] py-3 overflow-hidden">
        <div className="marquee-track flex gap-12 whitespace-nowrap w-[200%]">
          {Array(8).fill(['BELLA CIAO', '★', 'LA CASA DE PAPEL', '★', 'THE PROFESSOR', '★', 'BELLA CIAO', '★']).flat().map((t, i) => (
            <span key={i} className={`font-bebas text-xs tracking-[0.3em] ${t === '★' ? 'text-[#C8102E]' : 'text-[#333]'}`}>
              {t}
            </span>
          ))}
        </div>
      </div>
    </section>
  );
}
