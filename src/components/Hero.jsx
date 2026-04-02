import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { Download, Mail } from 'lucide-react';
import portraitImg from '../assets/kritagya_ghibli.png';

export default function Hero() {
  const containerRef = useRef(null);
  
  useEffect(() => {
    const ctx = gsap.context(() => {
      const tl = gsap.timeline({ delay: 0.05 });
      
      tl.from(".hero-badge", {
        y: -10,
        opacity: 0,
        duration: 0.4,
        ease: "power3.out"
      })
      .from(".hero-title", {
        y: 20,
        opacity: 0,
        duration: 0.5,
        ease: "power3.out"
      }, "-=0.25")
      .from(".hero-subtitle", {
        y: 15,
        opacity: 0,
        duration: 0.4,
        ease: "power2.out"
      }, "-=0.3")
      .from(".hero-socials", {
        y: 10,
        opacity: 0,
        duration: 0.3,
        ease: "power2.out"
      }, "-=0.25")
      .from(".hero-cta", {
        y: 10,
        opacity: 0,
        duration: 0.3,
        ease: "power2.out"
      }, "-=0.2")
      .from(".hero-portrait", {
        scale: 0.9,
        opacity: 0,
        duration: 0.6,
        ease: "power3.out"
      }, "-=0.5");
    }, containerRef);
    return () => ctx.revert();
  }, []);

  return (
    <section 
      ref={containerRef}
      className="relative min-h-[100dvh] w-full flex items-center justify-center p-8 md:p-16 overflow-hidden bg-obsidian"
    >
      {/* Background Gradient & Glow */}
      <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-champagne/5 blur-[120px] rounded-full pointer-events-none"></div>
      <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-champagne/5 blur-[120px] rounded-full pointer-events-none"></div>
      
      {/* Dot grid background */}
      <div className="absolute inset-0 opacity-[0.03] pointer-events-none" style={{
        backgroundImage: 'radial-gradient(circle, #C9A84C 1px, transparent 1px)',
        backgroundSize: '30px 30px'
      }}></div>

      {/* Content wrapper */}
      <div className="relative z-10 max-w-7xl w-full pt-20 flex flex-col-reverse lg:flex-row items-center justify-between gap-16 lg:gap-24">
        
        {/* Text Content */}
        <div className="flex-1 max-w-3xl flex flex-col items-start text-left">
        
        {/* Available badge */}
        <div className="hero-badge flex items-center gap-2 mb-8 px-4 py-2 rounded-full border border-champagne/20 bg-champagne/5">
          <span className="relative flex h-2 w-2">
            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-green-400/60 opacity-75"></span>
            <span className="relative inline-flex rounded-full h-2 w-2 bg-green-500"></span>
          </span>
          <span className="font-mono text-xs text-champagne/80 tracking-widest uppercase">Available for Work</span>
        </div>
        
        <h1 className="hero-badge text-champagne font-mono text-sm tracking-widest uppercase mb-8">
          Kritagya Parajuli
        </h1>
        
        <h2 className="hero-title text-5xl md:text-7xl lg:text-[6rem] font-sans font-bold text-ivory tracking-tight leading-[1.1] mb-6">
          Crafting native iOS <span className="text-ivory/40 hover:text-champagne/60 transition-colors duration-700">experiences.</span>
        </h2>
        
        <p className="hero-subtitle text-lg md:text-xl font-sans text-ivory/60 max-w-2xl leading-relaxed mb-8">
          Clean architecture. Fluid interfaces. Real-time performance.
          Building scalable mobile applications using SwiftUI and UIKit.
        </p>

        {/* Social Icons */}
        <div className="hero-socials flex flex-wrap items-center gap-4 mb-12">
          <a href="https://github.com/kritagyaparajuli" target="_blank" rel="noopener noreferrer" className="p-3 bg-slate hover:bg-slate/80 rounded-full border border-ivory/10 transition-all duration-300 hover:scale-110 hover:shadow-[0_0_15px_rgba(201,168,76,0.3)] group flex items-center justify-center">
            <img src="https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/github/github-original.svg" alt="GitHub" className="w-5 h-5 object-contain filter invert opacity-70 group-hover:opacity-100 transition-all duration-300" />
            <span className="sr-only">GitHub</span>
          </a>
          <a href="https://linkedin.com/in/kritagyaparajuli" target="_blank" rel="noopener noreferrer" className="p-3 bg-slate hover:bg-slate/80 rounded-full border border-ivory/10 transition-all duration-300 hover:scale-110 hover:shadow-[0_0_15px_rgba(201,168,76,0.3)] group flex items-center justify-center">
            <img src="https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/linkedin/linkedin-original.svg" alt="LinkedIn" className="w-5 h-5 object-contain filter grayscale opacity-70 group-hover:grayscale-0 group-hover:opacity-100 transition-all duration-300" />
            <span className="sr-only">LinkedIn</span>
          </a>
          <a href="mailto:kritagyaparajuli@gmail.com" className="p-3 bg-slate text-ivory/70 hover:text-champagne hover:bg-slate/80 rounded-full border border-ivory/10 transition-all duration-300 hover:scale-110 hover:shadow-[0_0_15px_rgba(201,168,76,0.3)] group flex items-center justify-center">
            <Mail className="w-5 h-5" />
            <span className="sr-only">Email</span>
          </a>
        </div>
        
        {/* Buttons */}
        <div className="hero-cta flex flex-wrap items-center gap-6">
          <a 
            href="#work"
            className="group relative overflow-hidden inline-flex items-center justify-center bg-champagne text-obsidian px-8 py-4 rounded-full font-sans font-bold transition-all duration-300 shadow-lg hover:shadow-champagne/20 hover:scale-[1.03]"
          >
            <span className="relative z-10 transition-colors duration-300 group-hover:text-ivory">View My Work</span>
            <span className="absolute inset-0 bg-slate translate-y-[101%] group-hover:translate-y-0 transition-transform duration-300 ease-in-out"></span>
          </a>

          <a 
            href="/resume.pdf"
            download="KritagyaParajuli_Resume.pdf"
            className="group inline-flex items-center justify-center gap-2 px-8 py-4 rounded-full font-sans font-bold text-ivory border border-ivory/20 hover:border-champagne/50 hover:bg-champagne/5 transition-all duration-300 hover:scale-[1.03]"
          >
            <Download className="w-5 h-5 group-hover:text-champagne transition-colors" />
            <span className="group-hover:text-champagne transition-colors">Download Resume</span>
          </a>
        </div>
        </div>

        {/* Hero Image */}
        <div className="hero-portrait relative w-64 h-64 md:w-80 md:h-80 lg:w-[450px] lg:h-[450px] flex-shrink-0">
          <div className="absolute inset-0 bg-champagne/20 blur-3xl rounded-full animate-pulse" style={{ animationDuration: '4s' }}></div>
          <div className="relative w-full h-full p-2 border border-ivory/10 rounded-full bg-slate/30 backdrop-blur-sm group hover:scale-[1.02] transition-transform duration-500">
            <img 
              src={portraitImg} 
              alt="Portrait of Kritagya" 
              className="w-full h-full object-cover rounded-full shadow-[0_0_40px_rgba(0,0,0,0.5)]"
            />
          </div>
        </div>
      </div>
      
      {/* Scroll indicator */}
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 opacity-40 animate-bounce" style={{ animationDuration: '2s' }}>
        <span className="font-mono text-[10px] tracking-widest uppercase text-ivory/50">Scroll</span>
        <div className="w-px h-8 bg-gradient-to-b from-champagne/50 to-transparent"></div>
      </div>
    </section>
  );
}
