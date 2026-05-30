import { useEffect, useRef, useState } from 'react';
import { gsap } from 'gsap';

export default function Navbar() {
  const navRef = useRef(null);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    gsap.fromTo(navRef.current,
      { y: -80, opacity: 0 },
      { y: 0, opacity: 1, duration: 1, ease: 'power3.out', delay: 0.5 }
    );

    const onScroll = () => setScrolled(window.scrollY > 60);
    window.addEventListener('scroll', onScroll);
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const links = ['Story', 'Characters', 'Heist'];

  return (
    <nav
      ref={navRef}
      className={`fixed top-0 left-0 right-0 z-50 flex items-center justify-between px-8 py-5 transition-all duration-500 ${
        scrolled ? 'bg-black/90 backdrop-blur-md border-b border-red-900/40' : ''
      }`}
    >
      {/* Logo */}
      <div className="flex items-center gap-3">
        <div className="w-8 h-8 relative">
          <svg viewBox="0 0 32 32" fill="none" xmlns="http://www.w3.org/2000/svg">
            <circle cx="16" cy="16" r="15" stroke="#C8102E" strokeWidth="1.5"/>
            <path d="M8 12 L16 8 L24 12 L24 22 L8 22 Z" fill="none" stroke="#C8102E" strokeWidth="1.2"/>
            <circle cx="16" cy="16" r="3" fill="#D4AF37"/>
          </svg>
        </div>
        <span className="font-bebas text-xl tracking-[0.2em] text-[#f5f0e8]">
          LA <span className="text-[#C8102E]">CASA</span> DE PAPEL
        </span>
      </div>

      {/* Links */}
      <ul className="hidden md:flex items-center gap-8">
        {links.map((link) => (
          <li key={link}>
            <a
              href={`#${link.toLowerCase()}`}
              className="text-sm tracking-[0.18em] text-[#888] hover:text-[#C8102E] transition-colors duration-300 uppercase relative group"
              data-hover
            >
              {link}
              <span className="absolute -bottom-0.5 left-0 w-0 h-px bg-[#C8102E] transition-all duration-300 group-hover:w-full" />
            </a>
          </li>
        ))}
      </ul>

      {/* CTA */}
      <button
        data-hover
        className="hidden md:flex items-center gap-2 border border-[#C8102E] text-[#C8102E] text-xs tracking-[0.2em] uppercase px-5 py-2.5 hover:bg-[#C8102E] hover:text-white transition-all duration-300"
      >
        <span className="w-1.5 h-1.5 rounded-full bg-current animate-pulse" />
        Watch Now
      </button>
    </nav>
  );
}
