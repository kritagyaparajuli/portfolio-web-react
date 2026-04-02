import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import firebaseLogo from '../assets/Firebase.svg';
import coreDataLogo from '../assets/coredata.png';
import mongooseLogo from '../assets/moongoose.png';

gsap.registerPlugin(ScrollTrigger);

const skillGroups = [
  {
    title: "Languages",
    skills: ["Swift", "Objective-C", "JavaScript"],
    isExploring: false
  },
  {
    title: "Frameworks",
    skills: ["UIKit", "SwiftUI", "Combine", "CoreData", "Firebase", "MapKit"],
    isExploring: false
  },
  {
    title: "Architecture",
    skills: ["MVVM", "Coordinator", "Delegation", "Dependency Injection"],
    isExploring: false
  },
  {
    title: "Libraries",
    skills: ["Alamofire", "SDWebImage", "WebSocket", "eSewa SDK", "Khalti SDK"],
    isExploring: false
  },
  {
    title: "Tools",
    skills: ["Xcode", "Git", "GitLab", "Jira", "Azure DevOps", "Postman", "Figma"],
    isExploring: false
  },
  {
    title: "Backend",
    skills: ["Node.js", "Express.js", "MongoDB", "Arcjet"],
    isExploring: true
  }
];

const devicons = [
  "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/swift/swift-original.svg",
  "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/objectivec/objectivec-plain.svg",
  "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/javascript/javascript-original.svg",
  "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/apple/apple-original.svg",
  firebaseLogo,
  "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/xcode/xcode-original.svg",
  "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/git/git-original.svg",
  "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/gitlab/gitlab-original.svg",
  "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/postman/postman-original.svg",
  "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/figma/figma-original.svg",
  "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/nodejs/nodejs-original.svg",
  "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/express/express-original.svg",
  mongooseLogo,
  "https://www.google.com/s2/favicons?domain=arcjet.com&sz=128",
  "https://www.google.com/s2/favicons?domain=developer.apple.com/xcode/swiftui/&sz=128",
  coreDataLogo
];

function MinimalGridCanvas() {
  const canvasRef = useRef(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    let animationFrameId;
    let offsetY = 0;

    const resize = () => {
      const dpr = window.devicePixelRatio || 1;
      const rect = canvas.getBoundingClientRect();
      canvas.width = rect.width * dpr;
      canvas.height = rect.height * dpr;
      ctx.scale(dpr, dpr);
    };

    window.addEventListener('resize', resize);
    resize();

    const draw = () => {
      const rect = canvas.getBoundingClientRect();
      const w = rect.width;
      const h = rect.height;

      ctx.clearRect(0, 0, w, h);

      ctx.fillStyle = 'rgba(201, 168, 76, 0.08)';
      
      // Extremely slow and subtle drift
      offsetY = (offsetY + 0.1) % 40;

      for (let x = 0; x < w; x += 40) {
        for (let y = -40; y < h + 40; y += 40) {
          // Calculate distance from center to fade edges smoothly
          const distanceFromCenterY = Math.abs((y + offsetY) - (h / 2));
          // Fade out towards top/bottom
          const opacityMult = Math.max(0, 1 - (distanceFromCenterY / (h / 1.5)));
          
          ctx.globalAlpha = opacityMult * 0.5;
          ctx.beginPath();
          ctx.arc(x, y + offsetY, 1, 0, Math.PI * 2);
          ctx.fill();
        }
      }
      ctx.globalAlpha = 1;

      animationFrameId = requestAnimationFrame(draw);
    };
    draw();

    return () => {
      window.removeEventListener('resize', resize);
      cancelAnimationFrame(animationFrameId);
    };
  }, []);

  return (
    <canvas 
      ref={canvasRef} 
      className="absolute inset-0 w-full h-full pointer-events-none z-0 opacity-50" 
    />
  );
}

export default function Skills() {
  const sectionRef = useRef(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: sectionRef.current,
          start: "top 75%",
        }
      });

      tl.fromTo(".stack-title", 
        { opacity: 0, x: -50, filter: "blur(10px)" },
        { opacity: 1, x: 0, filter: "blur(0px)", duration: 1, ease: "power3.out" }
      )
      .fromTo(".stack-marquee",
        { opacity: 0, filter: "blur(5px)" },
        { opacity: 1, filter: "blur(0px)", duration: 1, ease: "power2.out" },
        "-=0.6"
      )
      .fromTo(".skill-group",
        { opacity: 0, y: 20 },
        { opacity: 1, y: 0, stagger: 0.15, duration: 0.8, ease: "power3.out", clearProps: "all" },
        "-=0.4"
      );

      gsap.fromTo(".skill-tag", 
        { opacity: 0, scale: 0.8 },
        {
          scrollTrigger: {
            trigger: ".skill-tag",
            start: "top 90%",
          },
          opacity: 1,
          scale: 1,
          stagger: 0.04,
          duration: 0.5,
          ease: "back.out(1.5)",
          clearProps: "all"
        }
      );
    }, sectionRef);
    return () => ctx.revert();
  }, []);

  // Simple helper to distribute float classes
  const getFloatClass = (idx) => {
    const mods = ['animate-float', 'animate-float-delayed', 'animate-float-slow'];
    return mods[idx % 3];
  };

  return (
    <section id="skills" ref={sectionRef} className="relative py-32 px-8 w-full overflow-hidden bg-obsidian border-t border-champagne/10">
      <MinimalGridCanvas />
      
      <div className="relative z-10 max-w-7xl mx-auto">
        <h2 className="stack-title text-7xl md:text-[10rem] font-sans font-bold text-ivory/5 text-center md:text-left tracking-tighter mb-8 -ml-4 hover:text-ivory/10 transition-colors duration-1000">
          Stack
        </h2>
        
        {/* Elegant Marquee using Devicons */}
        <div className="stack-marquee w-full overflow-hidden mb-16 py-8 relative !cursor-default [mask-image:linear-gradient(to_right,transparent,black_15%,black_85%,transparent)] group">
          <div className="flex w-max animate-marquee gap-16 md:gap-24 pl-16 md:pl-24 hover:[animation-play-state:paused]">
            {[...devicons, ...devicons].map((src, idx) => (
              <div key={idx} className="flex-shrink-0 w-12 h-12 md:w-14 md:h-14 flex items-center justify-center opacity-70 grayscale-[30%] hover:scale-125 hover:opacity-100 hover:grayscale-0 transition-all duration-300 drop-shadow-[0_0_15px_rgba(201,168,76,0.1)] hover:drop-shadow-[0_0_20px_rgba(201,168,76,0.5)]">
                <img src={src} alt="tech-icon" className="w-full h-full object-contain transition-all duration-500 rounded" />
              </div>
            ))}
          </div>
        </div>

        <div className="flex flex-col gap-12 max-w-4xl cursor-default">
          {skillGroups.map((group, idx) => (
            <div key={idx} className="skill-group flex flex-col md:flex-row md:items-start gap-4 md:gap-12 group">
              <div className="w-48 shrink-0 flex items-center md:mt-2">
                <h3 className="font-sans font-bold text-ivory/60 uppercase tracking-widest text-sm group-hover:text-champagne transition-colors duration-500">
                  {group.title}
                </h3>
                {group.isExploring && (
                  <span className="ml-3 font-mono text-[10px] text-champagne/50 px-2 py-0.5 border border-champagne/20 rounded bg-champagne/5 animate-pulse">
                    Exploring
                  </span>
                )}
              </div>
              <div className="flex flex-wrap gap-3">
                {group.skills.map((skill, sIdx) => {
                  const floatClass = getFloatClass(sIdx + idx);
                  return (
                    <div key={sIdx} className={`skill-tag inline-block ${floatClass}`}>
                      <span 
                        className={`inline-block font-mono text-sm px-4 py-2 rounded-full cursor-default transition-all duration-300 transform hover:scale-110 hover:-translate-y-1 hover:shadow-[0_0_15px_rgba(201,168,76,0.5)] ${
                          group.isExploring 
                            ? 'bg-slate/50 text-ivory/40 hover:bg-champagne/20 hover:text-champagne hover:border-champagne/40 border border-transparent' 
                            : 'bg-slate text-ivory hover:bg-champagne hover:text-obsidian shadow-xl'
                        }`}
                      >
                        {skill}
                      </span>
                    </div>
                  );
                })}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
