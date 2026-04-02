import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

function TimelineLine() {
  return (
    <div className="absolute left-[24px] top-4 bottom-4 w-px bg-gradient-to-b from-champagne/50 via-champagne/20 to-transparent shadow-[0_0_8px_rgba(201,168,76,0.5)] z-0 hidden md:block"></div>
  );
}

export default function Experience() {
  const containerRef = useRef(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      // Section title animation
      gsap.fromTo(".exp-title",
        { y: 30, opacity: 0 },
        {
          scrollTrigger: {
            trigger: containerRef.current,
            start: "top 80%",
          },
          y: 0,
          opacity: 1,
          duration: 0.8,
          ease: "power3.out"
        }
      );

      // Experience entries stagger
      gsap.fromTo(".exp-entry", 
        { y: 40, opacity: 0 },
        {
          scrollTrigger: {
            trigger: containerRef.current,
            start: "top 75%",
          },
          y: 0,
          opacity: 1,
          stagger: 0.25,
          duration: 0.9,
          ease: "power2.out",
          clearProps: "all"
        }
      );
    }, containerRef);
    return () => ctx.revert();
  }, []);

  return (
    <section id="experience" ref={containerRef} className="py-24 px-8 w-full bg-obsidian text-ivory border-t border-champagne/10">
      <div className="max-w-4xl mx-auto">
        <div className="exp-title mb-20 flex flex-col md:flex-row md:items-end gap-4">
          <h2 className="text-4xl md:text-6xl font-sans font-bold text-ivory tracking-tight text-center md:text-left">Experience</h2>
          <span className="font-mono text-sm text-ivory/30 pb-1 hidden md:inline">4+ years in production iOS</span>
        </div>
        
        <div className="relative space-y-20">
          <TimelineLine />
          
          {/* Card 1: F1Soft */}
          <div className="exp-entry relative flex flex-col md:flex-row gap-8 md:gap-12 group">
            {/* Timeline Dot */}
            <div className="hidden md:flex absolute left-[24.5px] -translate-x-1/2 top-1.5 w-3 h-3 rounded-full bg-champagne ring-4 ring-obsidian z-10 group-hover:scale-150 group-hover:shadow-[0_0_15px_rgba(201,168,76,0.5)] transition-all duration-300"></div>
            
            <div className="md:w-1/3 md:text-right shrink-0 md:pl-0 md:pr-12 md:mt-1">
              <p className="font-mono text-champagne tracking-widest uppercase text-sm mb-2">Aug 2024 – Present</p>
              <h4 className="text-xl font-sans text-ivory/60 mb-1">Pulchowk, Lalitpur</h4>
              <span className="hidden md:inline-block mt-2 font-mono text-[10px] text-green-500/70 px-2 py-0.5 border border-green-500/20 rounded bg-green-500/5">
                Current
              </span>
            </div>
            
            <div className="md:w-2/3 bg-slate/30 p-8 rounded-[2rem] border border-ivory/5 hover:border-champagne/30 transition-all duration-500 hover:-translate-y-2 hover:shadow-[0_15px_30px_rgba(201,168,76,0.1)] hover:bg-slate/40 relative overflow-hidden">
              {/* Subtle corner glow */}
              <div className="absolute -top-16 -right-16 w-32 h-32 bg-champagne/0 group-hover:bg-champagne/10 blur-[50px] rounded-full transition-all duration-700 pointer-events-none"></div>
              
              <div className="relative z-10">
                <h3 className="text-3xl font-bold font-sans tracking-tight mb-1">Mid Level iOS Developer</h3>
                <h4 className="text-xl font-sans font-medium text-champagne mb-6">F1Soft International</h4>
                <ul className="space-y-4">
                  <li className="flex text-sm md:text-base font-sans text-ivory/80 leading-relaxed">
                    <span className="text-champagne/50 mr-4 font-bold">·</span>
                    Developed a remittance app used internationally using SwiftUI and UIKit.
                  </li>
                  <li className="flex text-sm md:text-base font-sans text-ivory/80 leading-relaxed">
                    <span className="text-champagne/50 mr-4 font-bold">·</span>
                    Built reusable and scalable UI components using SwiftUI for rapid development and consistent design.
                  </li>
                  <li className="flex text-sm md:text-base font-sans text-ivory/80 leading-relaxed">
                    <span className="text-champagne/50 mr-4 font-bold">·</span>
                    Utilized SwiftUI's state management for reactive UI and dynamic data flow.
                  </li>
                  <li className="flex text-sm md:text-base font-sans text-ivory/80 leading-relaxed">
                    <span className="text-champagne/50 mr-4 font-bold">·</span>
                    Implemented Combine framework for data binding, event handling, error handling, and real-time UI updates.
                  </li>
                </ul>
              </div>
            </div>
          </div>

          {/* Card 2: InfoDevelopers */}
          <div className="exp-entry relative flex flex-col md:flex-row gap-8 md:gap-12 group">
            {/* Timeline Dot */}
            <div className="hidden md:flex absolute left-[24.5px] -translate-x-1/2 top-1.5 w-3 h-3 rounded-full bg-slate ring-4 ring-obsidian z-10 border border-champagne/50 group-hover:bg-champagne group-hover:scale-150 group-hover:shadow-[0_0_15px_rgba(201,168,76,0.5)] transition-all duration-300"></div>
            
            <div className="md:w-1/3 md:text-right shrink-0 md:pl-0 md:pr-12 md:mt-1">
              <p className="font-mono text-champagne/60 tracking-widest uppercase text-sm mb-2">Jul 2022 – Aug 2024</p>
              <h4 className="text-xl font-sans text-ivory/40 mb-1">Sanepa, Lalitpur</h4>
              <span className="hidden md:inline-block mt-2 font-mono text-[10px] text-ivory/30 px-2 py-0.5 border border-ivory/10 rounded">
                2 years
              </span>
            </div>
            
            <div className="md:w-2/3 bg-slate/30 p-8 rounded-[2rem] border border-ivory/5 hover:border-champagne/30 transition-all duration-500 hover:-translate-y-2 hover:shadow-[0_15px_30px_rgba(201,168,76,0.1)] hover:bg-slate/40 relative overflow-hidden">
              <div className="absolute -top-16 -right-16 w-32 h-32 bg-champagne/0 group-hover:bg-champagne/10 blur-[50px] rounded-full transition-all duration-700 pointer-events-none"></div>
              
              <div className="relative z-10">
                <h3 className="text-3xl font-bold font-sans tracking-tight mb-1 text-ivory/90">Junior iOS Developer</h3>
                <h4 className="text-xl font-sans font-medium text-champagne/80 mb-6">InfoDevelopers</h4>
                <ul className="space-y-4">
                  <li className="flex text-sm md:text-base font-sans text-ivory/70 leading-relaxed">
                    <span className="text-champagne/40 mr-4 font-bold">·</span>
                    Contributed to the development of multiple iOS apps including mobile banking, live vehicle tracking, attendance management, and e-commerce platforms.
                  </li>
                  <li className="flex text-sm md:text-base font-sans text-ivory/70 leading-relaxed">
                    <span className="text-champagne/40 mr-4 font-bold">·</span>
                    Implemented robust API integration using Alamofire for features like top-up, bank transfers, and cooperative transfers.
                  </li>
                  <li className="flex text-sm md:text-base font-sans text-ivory/70 leading-relaxed">
                    <span className="text-champagne/40 mr-4 font-bold">·</span>
                    Built a flexible theming system allowing cooperatives to customize the app's appearance.
                  </li>
                  <li className="flex text-sm md:text-base font-sans text-ivory/70 leading-relaxed">
                    <span className="text-champagne/40 mr-4 font-bold">·</span>
                    Integrated multiple map services (Google, Microsoft, Apple) and real-time communication using Firebase and WebSocket.
                  </li>
                </ul>
              </div>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
}
