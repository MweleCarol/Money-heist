import { useEffect, useRef, useState } from 'react';
import { gsap } from 'gsap';
import { motion, AnimatePresence } from 'framer-motion';

export default function Hero() {
  // ── Refs ──────────────────────────────────────────────────────────────────
  const heroRef = useRef(null);           // The whole section
  const titleRef = useRef(null);          // "MONEY" heading (for GSAP entrance)
  const subtitleRef = useRef(null);       // Tagline paragraph
  const maskContainerRef = useRef(null);  // The image card on the right
  const professorLayerRef = useRef(null); // The professor image layer (gets clipped)

  // ── State ─────────────────────────────────────────────────────────────────
  const [hovered, setHovered] = useState(false);       // Is the mouse inside the card?
  const [revealed, setRevealed] = useState(false);     // Has user hovered at least once? (hides hint)
  const [mousePos, setMousePos] = useState({ x: 160, y: 210 }); // Mouse position relative to the card
  const [spotRadius, setSpotRadius] = useState(0);     // Current rendered spotlight radius (px)

  // ── Spotlight animation refs ───────────────────────────────────────────────
  // These use refs (not state) because they update every animation frame
  // and we don't want to trigger re-renders on every frame
  const rafRef = useRef(null);          // Holds the requestAnimationFrame ID so we can cancel it
  const targetRadius = useRef(0);       // Where the radius is trying to get to (0 = closed, 110 = open)
  const currentRadius = useRef(0);      // Where the radius actually is right now (lerped toward target)

  useEffect(() => {
    // ── Page entrance animations (GSAP) ──────────────────────────────────────
    const tl = gsap.timeline({ delay: 0.2 });

    // Red horizontal lines wipe in from left
    tl.fromTo('.hero-line', { scaleX: 0, transformOrigin: 'left' }, {
      scaleX: 1, duration: 1.2, stagger: 0.15, ease: 'power4.out'
    });

    // "MONEY" title crashes up from below with a slight skew
    tl.fromTo(titleRef.current,
      { y: 120, opacity: 0, skewY: 8 },
      { y: 0, opacity: 1, skewY: 0, duration: 1.1, ease: 'expo.out' },
      '-=0.5' // overlap with previous animation by 0.5s
    );

    // Subtitle fades up
    tl.fromTo(subtitleRef.current,
      { y: 40, opacity: 0 },
      { y: 0, opacity: 1, duration: 0.8, ease: 'power3.out' },
      '-=0.4'
    );

    // Image card scales in with a spring bounce
    tl.fromTo(maskContainerRef.current,
      { scale: 0.8, opacity: 0 },
      { scale: 1, opacity: 1, duration: 1, ease: 'back.out(1.4)' },
      '-=0.6'
    );

    // CTA buttons stagger up one by one
    tl.fromTo('.hero-cta',
      { y: 30, opacity: 0 },
      { y: 0, opacity: 1, duration: 0.6, stagger: 0.1, ease: 'power2.out' },
      '-=0.3'
    );

    // Continuous gentle float on the image card (loops forever)
    gsap.to(maskContainerRef.current, {
      y: -12,         // Float up 12px
      duration: 3,
      repeat: -1,     // Loop forever
      yoyo: true,     // Reverse back down each time
      ease: 'sine.inOut',
      delay: 1.5
    });

    // Marquee text scrolls left on a loop
    gsap.to('.marquee-track', {
      x: '-50%',      // Move left by half its width (the track is 200% wide, so this loops seamlessly)
      duration: 20,
      repeat: -1,
      ease: 'none'    // Constant speed, no easing
    });

    // ── Spotlight radius lerp loop ────────────────────────────────────────────
    // Runs every animation frame. Smoothly moves currentRadius toward targetRadius.
    // This is called "lerp" (linear interpolation): each frame we close 12% of the gap.
    // Result: fast at first, slows down as it approaches the target — like a spring.
    const animateRadius = () => {
      const diff = targetRadius.current - currentRadius.current;
      currentRadius.current += diff * 0.12; // 0.12 = "speed" — increase for snappier, decrease for slower

      // Only update React state when there's a meaningful change (avoids unnecessary renders)
      if (Math.abs(diff) > 0.5) {
        setSpotRadius(Math.round(currentRadius.current));
      }

      rafRef.current = requestAnimationFrame(animateRadius); // Schedule next frame
    };
    rafRef.current = requestAnimationFrame(animateRadius); // Start the loop

    // Cleanup: cancel the animation frame loop when the component unmounts
    return () => {
      if (rafRef.current) cancelAnimationFrame(rafRef.current);
    };
  }, []);

  // ── Mouse event handlers ──────────────────────────────────────────────────

  const handleMouseEnter = () => {
    setHovered(true);
    setRevealed(true);               // Hide the "hover to reveal" hint permanently
    targetRadius.current = 80;      // ← CHANGE THIS to adjust spotlight size (px)
                                     //   Smaller = tighter torch (e.g. 60)
                                     //   Larger  = wider reveal  (e.g. 180)
    gsap.to(maskContainerRef.current, { scale: 1.03, duration: 0.4, ease: 'power2.out' });
  };

  const handleMouseLeave = () => {
    setHovered(false);
    targetRadius.current = 0;        // Shrink spotlight back to nothing
    gsap.to(maskContainerRef.current, { scale: 1, duration: 0.4, ease: 'power2.out' });
  };

  const handleMouseMove = (e) => {
    // Get mouse position relative to the card (not the whole page)
    const rect = maskContainerRef.current.getBoundingClientRect();
    setMousePos({
      x: e.clientX - rect.left,
      y: e.clientY - rect.top,
    });
  };

  // ── Spotlight clip-path ───────────────────────────────────────────────────
  // CSS clip-path circle() takes: circle(radius at centerX centerY)
  // This masks the professor layer to only show inside this circle
  const clipPath = `circle(${spotRadius}px at ${mousePos.x}px ${mousePos.y}px)`;

  return (
    <section
      ref={heroRef}
      className="relative min-h-screen flex items-center justify-between overflow-hidden bg-[#0a0a0a] px-8 lg:px-20 pt-24"
      id="hero"
    >
      {/* Thin red horizontal lines across the background */}
      {[15, 30, 50, 65, 80].map((top, i) => (
        <div
          key={i}
          className="hero-line absolute left-0 right-0 h-px bg-[#C8102E] opacity-5"
          style={{ top: `${top}%` }}
        />
      ))}

      {/* Giant faded "BELLA CIAO" behind everything */}
      <div className="absolute inset-0 flex items-center justify-center pointer-events-none select-none overflow-hidden">
        <span className="font-bebas text-[22vw] text-[#C8102E] opacity-[0.03] whitespace-nowrap tracking-tight">
          BELLA CIAO
        </span>
      </div>

      {/* Soft red glow blobs in corners */}
      <div className="absolute top-0 right-0 w-72 h-72 bg-[#C8102E] opacity-5 blur-[100px] rounded-full" />
      <div className="absolute bottom-0 left-0 w-48 h-48 bg-[#C8102E] opacity-8 blur-[80px] rounded-full" />

      {/* ── Left: Text content ─────────────────────────────────────────────── */}
      <div className="relative z-10 max-w-xl">

        {/* "Netflix Original Series" badge */}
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

        {/* "MONEY" — overflow hidden so GSAP slide-up is clipped cleanly */}
        <div className="overflow-hidden mb-2">
          <h1
            ref={titleRef}
            className="font-bebas text-[13vw] lg:text-[9vw] leading-none tracking-tight text-[#f5f0e8]"
          >
            MONEY
          </h1>
        </div>

        {/* "HEIST" — outlined text using WebkitTextStroke */}
        <div className="overflow-hidden">
          <h1
            className="font-bebas text-[13vw] lg:text-[9vw] leading-none tracking-tight"
            style={{ WebkitTextStroke: '2px #C8102E', color: 'transparent' }}
          >
            HEIST
          </h1>
        </div>

        {/* Tagline */}
        <div ref={subtitleRef} className="mt-6 mb-10">
          <p className="font-crimson text-lg text-[#888] leading-relaxed italic max-w-md">
            A criminal mastermind. An impossible heist. A red jumpsuit that became a revolution.
          </p>
          <p className="font-special text-[#D4AF37] text-sm tracking-wider mt-3">
            — La Casa de Papel
          </p>
        </div>

        {/* CTA buttons */}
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

        {/* Stats row */}
        <div className="hero-cta flex items-center gap-8 mt-12 pt-8 border-t border-[#222]">
          {[['5', 'Seasons'], ['67', 'Episodes'], ['94%', 'Rating']].map(([num, label]) => (
            <div key={label}>
              <div className="font-bebas text-3xl text-[#D4AF37]">{num}</div>
              <div className="text-xs tracking-[0.2em] text-[#555] uppercase">{label}</div>
            </div>
          ))}
        </div>
      </div>

      {/* ── Right: Image card with spotlight reveal ────────────────────────── */}
      <div className="relative z-10 flex-shrink-0 hidden lg:block">

        {/* "hover to reveal" hint — disappears after first hover */}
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

        {/* Image card */}
        <div
          ref={maskContainerRef}
          onMouseEnter={handleMouseEnter}
          onMouseLeave={handleMouseLeave}
          onMouseMove={handleMouseMove}
          data-hover
          className="relative w-[320px] h-[420px] cursor-none overflow-hidden"
          style={{ perspective: '800px' }}
        >
          {/* Outer decorative borders */}
          <div className="absolute -inset-3 border border-[#C8102E]/20 pointer-events-none z-20" />
          <div className="absolute -inset-6 border border-[#C8102E]/10 pointer-events-none z-20" />

          {/* Red corner tick marks */}
          {['-top-3 -left-3', '-top-3 -right-3', '-bottom-3 -left-3', '-bottom-3 -right-3'].map((pos, i) => (
            <div key={i} className={`absolute ${pos} w-4 h-4 pointer-events-none z-20`}>
              <div className="absolute top-0 left-0 w-full h-px bg-[#C8102E]" />
              <div className="absolute top-0 left-0 w-px h-full bg-[#C8102E]" />
            </div>
          ))}

          {/* ── Layer 1 (bottom): Dali mask — always fully visible ────────── */}
          <div className="absolute inset-0 overflow-hidden">
            <img
              src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTNQp-FV1BDNzHPDbWFVVrKtfG_HhKIzA7FTQ&s"
              alt="Dali Mask"
              className="w-full h-full object-cover"
              style={{ filter: 'grayscale(100%) contrast(1.1)' }}
            />
            {/* Red colour tint on top of the mask */}
            <div className="absolute inset-0 bg-[#C8102E] mix-blend-multiply opacity-25" />
            {/* Fade to black at the bottom */}
            <div className="absolute bottom-0 left-0 right-0 h-1/3 bg-gradient-to-t from-[#0a0a0a] to-transparent" />
            <div className="absolute bottom-6 left-0 right-0 text-center">
              <span className="font-bebas text-3xl text-[#f5f0e8] tracking-[0.3em] opacity-80">
                THE MASK
              </span>
            </div>
          </div>

          {/* ── Layer 2 (top): The Professor — clipped to the spotlight circle */}
          {/* Only the area inside the circle is visible; the rest is hidden     */}
          <div
            ref={professorLayerRef}
            className="absolute inset-0 overflow-hidden"
            style={{
              clipPath,              // e.g. "circle(110px at 160px 210px)"
              WebkitClipPath: clipPath, // Safari prefix
              willChange: 'clip-path',  // Hints to browser to GPU-accelerate this property
            }}
          >
            <img
              src="https://cdn.wallpapersafari.com/69/21/dvuPqn.jpg"
              alt="The Professor"
              className="w-full h-full object-cover object-top"
              style={{ filter: 'sepia(20%) contrast(1.05)' }}
            />
            <div className="absolute inset-0 bg-[#8B0000] mix-blend-multiply opacity-15" />
            <div className="absolute bottom-0 left-0 right-0 h-1/2 bg-gradient-to-t from-[#0a0a0a] to-transparent" />
            <div className="absolute bottom-6 left-0 right-0 text-center">
              <span className="font-bebas text-3xl text-[#D4AF37] tracking-[0.3em]">
                THE PROFESSOR
              </span>
              <p className="font-special text-xs text-[#888] tracking-widest mt-1">Sergio Marquina</p>
            </div>

            {/* Red ring glow at the edge of the spotlight circle */}
            {/* Uses a radial-gradient that only lights up near the circle's edge */}
            <div
              className="absolute inset-0 pointer-events-none"
              style={{
                background: `radial-gradient(circle ${spotRadius}px at ${mousePos.x}px ${mousePos.y}px,
                  transparent ${spotRadius - 18}px,
                  rgba(200,16,46,0.35) ${spotRadius - 8}px,
                  transparent ${spotRadius + 2}px
                )`,
              }}
            />
          </div>

          {/* CRT scanline texture over everything */}
          <div
            className="absolute inset-0 pointer-events-none opacity-5 z-10"
            style={{
              backgroundImage: 'repeating-linear-gradient(0deg, transparent, transparent 2px, rgba(0,0,0,0.5) 2px, rgba(0,0,0,0.5) 4px)'
            }}
          />

          {/* Small gold dot that sits at the cursor position inside the card */}
          {hovered && (
            <div
              className="absolute pointer-events-none z-10"
              style={{
                left: mousePos.x,
                top: mousePos.y,
                transform: 'translate(-50%, -50%)',
              }}
            >
              <div className="w-3 h-3 rounded-full border border-[#D4AF37] opacity-70" />
            </div>
          )}

          {/* One-shot red glitch flash when the mouse first enters */}
          {hovered && (
            <motion.div
              className="absolute inset-0 pointer-events-none z-10 mix-blend-screen"
              initial={{ opacity: 0 }}
              animate={{ opacity: [0, 0.08, 0, 0.05, 0] }}
              transition={{ duration: 0.3, times: [0, 0.1, 0.5, 0.7, 1] }}
              style={{ background: 'rgba(200,16,46,0.3)' }}
            />
          )}
        </div>

        {/* Vertical label rotated along the right edge */}
        <div className="absolute -right-10 top-1/2 -translate-y-1/2 rotate-90 origin-right">
          <span className="font-special text-xs tracking-[0.4em] text-[#333] uppercase whitespace-nowrap">
            Season 1-5 · 2017–2021
          </span>
        </div>
      </div>

      {/* ── Bottom scrolling marquee ───────────────────────────────────────── */}
      {/* The track is 200% wide with duplicated content so it loops seamlessly */}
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