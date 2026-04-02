import { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { Menu, X } from 'lucide-react';

gsap.registerPlugin(ScrollTrigger);

export default function Navbar() {
  const navRef = useRef(null);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const nav = navRef.current;
    if (!nav) return;

    // Scroll-based glass effect
    ScrollTrigger.create({
      trigger: "body",
      start: "top -10%",
      end: "top -20%",
      scrub: 0.5,
      animation: gsap.to(nav, {
        backgroundColor: "rgba(13, 13, 18, 0.6)",
        backdropFilter: "blur(24px)",
        borderColor: "rgba(201, 168, 76, 0.3)",
        borderWidth: "1px",
        ease: "power2.inOut"
      })
    });

    return () => ScrollTrigger.getAll().forEach(st => st.kill());
  }, []);

  const navLinks = [
    { href: "#work", label: "Work" },
    { href: "#features", label: "Features" },
    { href: "#skills", label: "Skills" },
    { href: "#experience", label: "Experience" },
  ];

  return (
    <>
      <nav 
        ref={navRef}
        className="fixed top-6 left-1/2 -translate-x-1/2 z-50 px-8 py-4 rounded-full transition-all border border-transparent w-[90%] max-w-4xl flex items-center justify-between"
      >
        <a href="#" className="group flex items-center gap-2">
          <svg width="36" height="36" viewBox="0 0 36 36" fill="none" xmlns="http://www.w3.org/2000/svg" className="transition-transform duration-300 group-hover:scale-105">
            <rect x="1" y="1" width="34" height="34" rx="10" stroke="#C9A84C" strokeWidth="1.5" fill="none" className="transition-colors duration-300" />
            <text x="18" y="23" textAnchor="middle" fontFamily="Inter, sans-serif" fontWeight="700" fontSize="14" fill="#C9A84C" letterSpacing="1" className="transition-colors duration-300">KP</text>
            <line x1="8" y1="29" x2="28" y2="29" stroke="#C9A84C" strokeWidth="1" strokeOpacity="0.3" />
          </svg>
        </a>
        <div className="hidden md:flex items-center space-x-8 text-sm font-mono tracking-tight text-ivory/80">
          {navLinks.map(link => (
            <a key={link.href} href={link.href} className="hover:-translate-y-[1px] hover:text-champagne transition-all relative after:content-[''] after:absolute after:bottom-[-4px] after:left-0 after:w-0 after:h-px after:bg-champagne after:transition-all after:duration-300 hover:after:w-full">
              {link.label}
            </a>
          ))}
        </div>
        
        {/* Mobile hamburger */}
        <button 
          className="md:hidden text-ivory/70 hover:text-champagne transition-colors"
          onClick={() => setMobileOpen(!mobileOpen)}
        >
          {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
        </button>

        <a 
          href="#contact" 
          className="hidden md:inline-flex group relative overflow-hidden bg-slate text-champagne px-6 py-2 rounded-full font-mono text-sm border border-champagne/20 transition-transform duration-300"
          style={{ transitionTimingFunction: "cubic-bezier(0.25, 0.46, 0.45, 0.94)" }}
          onMouseEnter={(e) => e.currentTarget.style.transform = 'scale(1.03)'}
          onMouseLeave={(e) => e.currentTarget.style.transform = 'scale(1)'}
        >
          <span className="relative z-10 group-hover:text-obsidian transition-colors duration-300">Hire Me</span>
          <span className="absolute inset-0 bg-champagne translate-y-full group-hover:translate-y-0 transition-transform duration-300 ease-in-out"></span>
        </a>
      </nav>

      {/* Mobile menu overlay */}
      {mobileOpen && (
        <div className="fixed inset-0 z-40 bg-obsidian/95 backdrop-blur-xl flex flex-col items-center justify-center gap-8 md:hidden">
          {navLinks.map(link => (
            <a 
              key={link.href} 
              href={link.href} 
              className="text-3xl font-sans font-bold text-ivory hover:text-champagne transition-colors"
              onClick={() => setMobileOpen(false)}
            >
              {link.label}
            </a>
          ))}
          <a 
            href="#contact" 
            className="mt-4 bg-champagne text-obsidian px-8 py-3 rounded-full font-sans font-bold"
            onClick={() => setMobileOpen(false)}
          >
            Hire Me
          </a>
        </div>
      )}
    </>
  );
}
