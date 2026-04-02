import { useRef, useEffect } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { Mail, ArrowRight, Phone } from 'lucide-react';

gsap.registerPlugin(ScrollTrigger);

export default function ContactFooter() {
  const containerRef = useRef(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      // Main contact card
      gsap.fromTo(".contact-card", 
        { y: 30, opacity: 0 },
        {
          scrollTrigger: {
            trigger: containerRef.current,
            start: "top 80%",
          },
          y: 0,
          opacity: 1,
          duration: 0.7,
          ease: "power2.out",
          clearProps: "all"
        }
      );

      // Footer elements
      gsap.fromTo(".footer-elem",
        { y: 15, opacity: 0 },
        {
          scrollTrigger: {
            trigger: ".footer-elem",
            start: "top 95%",
          },
          y: 0,
          opacity: 1,
          stagger: 0.1,
          duration: 0.5,
          ease: "power2.out",
          clearProps: "all"
        }
      );
    }, containerRef);
    return () => ctx.revert();
  }, []);

  return (
    <section id="contact" ref={containerRef} className="relative w-full bg-obsidian pt-32 px-4 md:px-8 selection:bg-champagne selection:text-obsidian flex flex-col border-t border-champagne/10">
      
      {/* Decorative background grid for the empty space */}
      <div className="absolute inset-x-0 top-0 h-full overflow-hidden pointer-events-none opacity-20">
        <svg width="100%" height="100%" xmlns="http://www.w3.org/2000/svg">
          <defs>
            <pattern id="contactGrid" width="40" height="40" patternUnits="userSpaceOnUse">
              <path d="M 40 0 L 0 0 0 40" fill="none" stroke="#C9A84C" strokeWidth="0.5" strokeOpacity="0.2"/>
            </pattern>
          </defs>
          <rect width="100%" height="100%" fill="url(#contactGrid)" />
        </svg>
      </div>

      <div className="relative z-10 max-w-6xl mx-auto w-full mb-32 contact-card">
        <div className="bg-obsidian/80 backdrop-blur-3xl border border-ivory/10 rounded-[3rem] md:rounded-[4rem] p-10 md:p-20 shadow-2xl overflow-hidden group">
          
          {/* Subtle interior glow */}
          <div className="absolute top-0 right-0 w-96 h-96 bg-champagne/10 blur-[100px] rounded-full pointer-events-none transition-transform duration-1000 group-hover:scale-110"></div>

          <div className="flex flex-col lg:flex-row gap-16 justify-between items-start relative z-10">
            {/* Context Left */}
            <div className="max-w-xl">
              <div className="flex items-center gap-3 text-champagne/80 font-mono text-sm tracking-widest uppercase mb-8">
                <span className="w-8 h-px bg-champagne/50"></span>
                What's Next
              </div>
              <h2 className="text-4xl md:text-6xl lg:text-7xl font-sans font-bold text-ivory tracking-tight leading-[1.1] mb-6">
                Let's build something <span className="font-serif italic text-champagne">exceptional.</span>
              </h2>
              <p className="text-lg font-sans text-ivory/60 leading-relaxed mb-12">
                I'm currently open to new opportunities. Whether you have a complex iOS architecture to scale, an idea to launch, or just want to say hi, my inbox is always open.
              </p>
              
              <a 
                href="mailto:kritagyaparajuli@gmail.com"
                className="inline-flex items-center gap-4 bg-champagne text-obsidian px-8 py-4 rounded-full font-sans font-bold transition-all duration-300 hover:shadow-[0_0_30px_rgba(201,168,76,0.3)] hover:scale-[1.02]"
              >
                <Mail className="w-5 h-5" />
                Say Hello
              </a>
            </div>

            {/* Direct Contacts Right */}
            <div className="flex flex-col gap-8 w-full lg:w-auto min-w-[300px]">
              
              <div className="bg-slate/50 rounded-[2rem] p-8 border border-ivory/5 hover:border-champagne/20 transition-colors duration-300 flex flex-col justify-between h-full">
                <h3 className="font-mono text-xs text-ivory/40 uppercase tracking-widest mb-6">Direct Line</h3>
                <a href="tel:+9779845978171" className="group flex items-center justify-between text-2xl font-sans font-medium text-ivory hover:text-champagne transition-colors pb-6 border-b border-ivory/5">
                  <span className="flex items-center gap-3">
                    <Phone className="w-5 h-5 text-champagne/50 group-hover:text-champagne transition-colors" />
                    +977 9845978171
                  </span>
                </a>
                
                <h3 className="font-mono text-xs text-ivory/40 uppercase tracking-widest mt-8 mb-6">Social</h3>
                <a href="https://linkedin.com/in/kritagyaparajuli" target="_blank" rel="noopener noreferrer" className="group flex items-center justify-between text-2xl font-sans font-medium text-ivory hover:text-champagne transition-colors">
                  LinkedIn
                  <ArrowRight className="w-6 h-6 text-champagne/50 group-hover:text-champagne group-hover:translate-x-2 transition-all" />
                </a>
              </div>
            </div>

          </div>
        </div>
      </div>

      {/* Footer */}
      <footer className="bg-obsidian px-8 md:px-16 pt-20 pb-12 w-full mt-auto mix-blend-normal z-10">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row justify-between items-start md:items-center gap-12 mb-16">
          
          <div className="flex flex-col footer-elem">
            <h4 className="font-serif italic text-3xl text-champagne mb-4">Kritagya Parajuli</h4>
            <p className="font-sans text-ivory/50 max-w-sm leading-relaxed">
              Crafting native iOS experiences — from mobile banking to real-time tracking.
            </p>
          </div>

          <div className="flex flex-col sm:flex-row gap-8 sm:gap-16 font-mono text-sm text-ivory/70 footer-elem">
            <div className="flex flex-col gap-3">
              <a href="#work" className="hover:-translate-y-[1px] hover:text-champagne transition-all">Work</a>
              <a href="#skills" className="hover:-translate-y-[1px] hover:text-champagne transition-all">Skills</a>
              <a href="#experience" className="hover:-translate-y-[1px] hover:text-champagne transition-all">Experience</a>
            </div>
            <div className="flex flex-col gap-3">
              <a href="https://linkedin.com/in/kritagyaparajuli" target="_blank" rel="noopener noreferrer" className="hover:-translate-y-[1px] hover:text-champagne transition-all">LinkedIn</a>
              <a href="mailto:kritagyaparajuli@gmail.com" className="hover:-translate-y-[1px] hover:text-champagne transition-all">Email</a>
              <a href="#" className="hover:-translate-y-[1px] hover:text-champagne transition-all">Back to Top</a>
            </div>
          </div>
        </div>

        <div className="footer-elem max-w-7xl mx-auto flex flex-col sm:flex-row justify-between items-center pt-8 border-t border-ivory/5 font-mono text-xs text-ivory/30">
          <div className="flex items-center gap-3 mb-4 sm:mb-0">
            <div className="relative flex h-2 w-2">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-green-400/50 opacity-75"></span>
              <span className="relative inline-flex rounded-full h-2 w-2 bg-green-500/80"></span>
            </div>
            <span>System Operational</span>
          </div>
          <div>© {new Date().getFullYear()} Kritagya Parajuli</div>
        </div>
      </footer>
    </section>
  );
}
