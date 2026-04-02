import { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { MousePointer2 } from 'lucide-react';

gsap.registerPlugin(ScrollTrigger);

function DiagnosticShuffler() {
  const containerRef = useRef(null);
  
  useEffect(() => {
    const ctx = gsap.context(() => {
      const cards = gsap.utils.toArray('.shuffle-item');
      let currentIndex = 0;
      
      const interval = setInterval(() => {
        gsap.to(cards[currentIndex], {
          y: -80,
          opacity: 0,
          scale: 0.9,
          ease: "power2.inOut",
          duration: 0.6,
          onComplete: () => {
             gsap.set(cards[currentIndex], { y: 20, zIndex: 0 });
             currentIndex = (currentIndex + 1) % cards.length;
             
             gsap.to(cards[currentIndex], {
               y: 0,
               opacity: 1,
               scale: 1,
               zIndex: 10,
               ease: "back.out(1.5)",
               duration: 0.6
             });
             
             const nextNext = (currentIndex + 1) % cards.length;
             gsap.to(cards[nextNext], {
               y: 10,
               opacity: 0.5,
               scale: 0.95,
               zIndex: 5,
               duration: 0.6
             });
          }
        });
      }, 3000);
      return () => clearInterval(interval);
    }, containerRef);
    return () => ctx.revert();
  }, []);

  return (
    <div ref={containerRef} className="relative h-48 w-full flex items-center justify-center">
      <div className="shuffle-item absolute w-3/4 bg-obsidian rounded-xl p-4 border border-champagne/10 shadow-xl" style={{ zIndex: 10 }}>
        <p className="font-mono text-sm text-champagne mb-1">UI.1</p>
        <p className="font-sans font-medium text-ivory">SwiftUI Components</p>
      </div>
      <div className="shuffle-item absolute w-3/4 bg-obsidian rounded-xl p-4 border border-champagne/10 shadow-xl" style={{ zIndex: 5, opacity: 0.5, transform: 'translateY(10px) scale(0.95)' }}>
        <p className="font-mono text-sm text-champagne mb-1">UI.2</p>
        <p className="font-sans font-medium text-ivory">UIKit Layouts</p>
      </div>
      <div className="shuffle-item absolute w-3/4 bg-obsidian rounded-xl p-4 border border-champagne/10 shadow-xl" style={{ zIndex: 0, opacity: 0, transform: 'translateY(20px) scale(0.9)' }}>
        <p className="font-mono text-sm text-champagne mb-1">UI.3</p>
        <p className="font-sans font-medium text-ivory">Cross-Platform Ready</p>
      </div>
    </div>
  );
}

function TelemetryTypewriter() {
  const messages = [
    "> Binding UI to Combine publisher...",
    "> WebSocket stream connected ✓",
    "> CombineLatest syncing 3 streams...",
    "> State updated: transactions loaded ✓"
  ];
  const [text, setText] = useState("");
  
  useEffect(() => {
    let currentMsg = 0;
    let currentChar = 0;
    let isDeleting = false;
    let timeout;
    
    const type = () => {
      const msg = messages[currentMsg];
      if (isDeleting) {
        setText(msg.substring(0, currentChar - 1));
        currentChar--;
      } else {
        setText(msg.substring(0, currentChar + 1));
        currentChar++;
      }
      
      let typeSpeed = isDeleting ? 30 : Math.random() * 50 + 50;
      
      if (!isDeleting && currentChar === msg.length) {
        typeSpeed = 2000;
        isDeleting = true;
      } else if (isDeleting && currentChar === 0) {
        isDeleting = false;
        currentMsg = (currentMsg + 1) % messages.length;
        typeSpeed = 500;
      }
      timeout = setTimeout(type, typeSpeed);
    };
    timeout = setTimeout(type, 1000);
    return () => clearTimeout(timeout);
  }, []);

  return (
    <div className="h-48 w-full bg-obsidian rounded-xl p-6 border border-champagne/10 flex flex-col justify-between shadow-inner">
      <div className="flex items-center space-x-2 text-xs font-mono text-ivory/40 uppercase">
        <span className="w-2 h-2 rounded-full bg-champagne animate-pulse"></span>
        <span>Live Feed</span>
      </div>
      <div className="font-mono text-sm text-ivory min-h-[4rem]">
        {text}
        <span className="inline-block w-2h-4 bg-champagne animate-pulse border-b-2 border-champagne">_</span>
      </div>
    </div>
  );
}

function CursorProtocolScheduler() {
  const containerRef = useRef(null);
  
  useEffect(() => {
    const ctx = gsap.context(() => {
      const tl = gsap.timeline({ repeat: -1 });
      tl.set(".scheduler-cursor", { x: 0, y: 0, opacity: 0 })
        .to(".scheduler-cursor", { opacity: 1, duration: 0.3 })
        .to(".scheduler-cursor", { x: 60, y: 30, duration: 1, ease: "power2.inOut" })
        .to(".day-wed", { backgroundColor: "#C9A84C", color: "#0D0D12", duration: 0.2 })
        .to(".scheduler-cursor", { scale: 0.8, yoyo: true, repeat: 1, duration: 0.1 })
        .to(".scheduler-cursor", { x: 120, y: 70, duration: 1, ease: "power2.inOut", delay: 0.5 })
        .to(".ship-btn", { scale: 0.95, duration: 0.1, yoyo: true, repeat: 1 })
        .to(".ship-btn", { backgroundColor: "#C9A84C", color: "#0D0D12", borderColor: "#C9A84C", duration: 0.2 }, "-=0.1")
        .to(".scheduler-cursor", { opacity: 0, duration: 0.5, delay: 0.5 })
        .set(".day-wed", { backgroundColor: "transparent", color: "inherit", delay: 0.5 })
        .set(".ship-btn", { backgroundColor: "transparent", color: "#C9A84C", borderColor: "rgba(201, 168, 76, 0.2)", delay: 0.5 });
    }, containerRef);
    return () => ctx.revert();
  }, []);

  return (
    <div ref={containerRef} className="relative h-48 w-full bg-obsidian rounded-xl p-6 border border-champagne/10 shadow-xl overflow-hidden flex flex-col justify-between">
      <div className="flex justify-between w-full font-mono text-xs text-ivory/60">
        {['S','M','T','W','T','F','S'].map((d, i) => (
          <div key={i} className={`w-6 h-6 flex items-center justify-center rounded-full transition-colors ${i === 3 ? 'day-wed' : ''}`}>
            {d}
          </div>
        ))}
      </div>
      <div className="self-end mt-auto">
        <button className="ship-btn px-4 py-1.5 rounded-full font-mono text-xs border border-champagne/20 text-champagne">
          Ship
        </button>
      </div>
      <MousePointer2 className="scheduler-cursor absolute top-4 left-4 w-6 h-6 text-ivory fill-ivory/20" />
    </div>
  );
}

export default function Features() {
  const sectionRef = useRef(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      // Title reveal
      gsap.fromTo(".features-header", 
        { y: 20, opacity: 0 },
        {
          scrollTrigger: {
            trigger: sectionRef.current,
            start: "top 95%",
          },
          y: 0,
          opacity: 1,
          duration: 0.5,
          ease: "power2.out",
          clearProps: "all"
        }
      );

      // Cards stagger
      gsap.fromTo(".feature-card", 
        { y: 30, opacity: 0 },
        {
          scrollTrigger: {
            trigger: sectionRef.current,
            start: "top 90%",
          },
          y: 0,
          opacity: 1,
          stagger: 0.1,
          duration: 0.5,
          ease: "power2.out",
          clearProps: "all"
        }
      );
    }, sectionRef);
    return () => ctx.revert();
  }, []);

  return (
    <section id="features" ref={sectionRef} className="py-24 px-8 md:px-16 w-full mx-auto relative bg-obsidian border-t border-champagne/10">
      
      <div className="max-w-7xl mx-auto">
        <div className="features-header mb-16">
          <h2 className="text-4xl md:text-6xl font-sans font-bold text-ivory tracking-tight mb-4 text-center md:text-left">Core Approaches</h2>
          <p className="text-lg md:text-xl font-sans text-ivory/50 max-w-2xl text-center md:text-left">
            Foundational methodologies applied across every product lifecycle.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          
          {/* Card 1 */}
          <div className="feature-card group bg-slate rounded-[2rem] p-8 shadow-2xl border border-ivory/5 flex flex-col transition-all duration-500 hover:-translate-y-2 hover:border-champagne/40 hover:shadow-[0_20px_40px_rgba(201,168,76,0.15)] cursor-default relative overflow-hidden">
            <div className="absolute -top-16 -right-16 w-32 h-32 bg-champagne/0 group-hover:bg-champagne/10 blur-[50px] rounded-full transition-all duration-700 pointer-events-none"></div>
            <DiagnosticShuffler />
            <div className="mt-8 relative z-10">
              <h3 className="font-sans font-bold text-2xl text-ivory group-hover:text-champagne transition-colors duration-300 mb-3">Native-First Engineering</h3>
              <p className="text-sm font-sans text-ivory/60 leading-relaxed">
                4+ years building production iOS apps in SwiftUI and UIKit, from remittance platforms to mobile banking and e-commerce.
              </p>
            </div>
          </div>

          {/* Card 2 */}
          <div className="feature-card group bg-slate rounded-[2rem] p-8 shadow-2xl border border-ivory/5 flex flex-col transition-all duration-500 hover:-translate-y-2 hover:border-champagne/40 hover:shadow-[0_20px_40px_rgba(201,168,76,0.15)] cursor-default relative overflow-hidden">
            <div className="absolute -top-16 -right-16 w-32 h-32 bg-champagne/0 group-hover:bg-champagne/10 blur-[50px] rounded-full transition-all duration-700 pointer-events-none"></div>
            <TelemetryTypewriter />
            <div className="mt-8 relative z-10">
              <h3 className="font-sans font-bold text-2xl text-ivory group-hover:text-champagne transition-colors duration-300 mb-3">Reactive Architecture</h3>
              <p className="text-sm font-sans text-ivory/60 leading-relaxed">
                Expert in Combine framework, MVVM, Coordinator pattern, and real-time data flows using WebSocket and Firebase.
              </p>
            </div>
          </div>

          {/* Card 3 */}
          <div className="feature-card group bg-slate rounded-[2rem] p-8 shadow-2xl border border-ivory/5 flex flex-col transition-all duration-500 hover:-translate-y-2 hover:border-champagne/40 hover:shadow-[0_20px_40px_rgba(201,168,76,0.15)] cursor-default relative overflow-hidden">
            <div className="absolute -top-16 -right-16 w-32 h-32 bg-champagne/0 group-hover:bg-champagne/10 blur-[50px] rounded-full transition-all duration-700 pointer-events-none"></div>
            <CursorProtocolScheduler />
            <div className="mt-8 relative z-10">
              <h3 className="font-sans font-bold text-2xl text-ivory group-hover:text-champagne transition-colors duration-300 mb-3">Shipping Under Pressure</h3>
              <p className="text-sm font-sans text-ivory/60 leading-relaxed">
                Delivered apps used internationally under strict Agile deadlines across fintech, logistics, and government sectors.
              </p>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
}

