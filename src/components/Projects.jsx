import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

const projects = [
  {
    name: "Fonemoney",
    type: "Remittance (Korea)",
    stack: ["Swift", "UIKit", "SwiftUI", "Combine", "Firebase", "Alamofire"],
    highlights: [
      "Coordinator pattern for modular navigation",
      "CombineLatest for multi-stream syncing and real-time form validation",
      "Firebase Crashlytics for real-time reporting"
    ]
  },
  {
    name: "mDabali",
    type: "Mobile Banking",
    stack: ["Swift", "UIKit", "Alamofire", "CoreData"],
    highlights: [
      "Dynamic cooperative theming system",
      "Utility payments for multiple telecom providers",
      "CoreData for efficient transaction history"
    ]
  },
  {
    name: "GeoTrack",
    type: "Vehicle Tracking",
    stack: ["Swift", "MapKit", "Firebase", "WebSocket"],
    highlights: [
      "Multi-provider map support (Google, Microsoft, Apple)",
      "WebSocket live tracking architecture",
      "Real-time driver updates and push notifications"
    ]
  },
  {
    name: "AquaWorld",
    type: "Mobile E-Commerce",
    stack: ["Swift", "Alamofire", "CoreData", "Firebase"],
    highlights: [
      "eSewa & Khalti SDK payment integrations",
      "Multiple delivery address management",
      "Seamless authentication via Firebase"
    ]
  },
  {
    name: "GIOMS",
    type: "Gov Attendance",
    stack: ["Swift", "Firebase", "WebSocket", "CoreData"],
    highlights: [
      "Offline-first attendance logging using CoreData",
      "Real-time leave approval system for leads",
      "WebSocket-based communication"
    ]
  }
];

export default function Projects() {
  const sectionRef = useRef(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      // Title reveal
      gsap.fromTo(".projects-header", 
        { y: 20, opacity: 0 },
        {
          scrollTrigger: {
            trigger: sectionRef.current,
            start: "top 85%",
          },
          y: 0,
          opacity: 1,
          duration: 0.6,
          ease: "power2.out",
          clearProps: "all"
        }
      );

      gsap.fromTo(".project-card", 
        { y: 30, opacity: 0 },
        {
          scrollTrigger: {
            trigger: sectionRef.current,
            start: "top 75%",
          },
          y: 0,
          opacity: 1,
          stagger: 0.1,
          duration: 0.6,
          ease: "power2.out",
          clearProps: "all"
        }
      );
    }, sectionRef);
    return () => ctx.revert();
  }, []);

  return (
    <section id="work" ref={sectionRef} className="py-24 px-8 md:px-16 w-full max-w-7xl mx-auto bg-obsidian">
      <div className="projects-header mb-16">
        <h2 className="text-4xl md:text-6xl font-sans font-bold text-ivory tracking-tight mb-4">Selected Work</h2>
        <p className="text-lg md:text-xl font-sans text-ivory/50 max-w-2xl">
          Production-grade applications scaled for fintech, logistics, and internal governance.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 md:gap-10">
        {projects.map((project, idx) => (
          <ProjectCard key={idx} project={project} index={idx} />
        ))}
      </div>
    </section>
  );
}

function ProjectCard({ project, index }) {
  return (
    <div className={`project-card group bg-slate/50 hover:bg-slate rounded-[2rem] p-8 md:p-10 border border-ivory/5 transition-all duration-500 hover:-translate-y-3 hover:shadow-[0_15px_40px_rgba(201,168,76,0.12)] hover:border-champagne/30 cursor-default relative overflow-hidden ${index === 0 ? 'lg:col-span-2' : ''}`}>
      {/* Subtle corner glow on hover */}
      <div className="absolute -top-20 -right-20 w-40 h-40 bg-champagne/0 group-hover:bg-champagne/10 blur-[60px] rounded-full transition-all duration-700 pointer-events-none"></div>
      
      <div className="relative z-10">
        <div className="flex flex-col sm:flex-row sm:items-start justify-between mb-6 gap-4">
          {/* Project number */}
          <div className="flex items-baseline gap-4">
            <span className="font-mono text-champagne/20 text-4xl font-bold group-hover:text-champagne/40 transition-colors duration-500">
              {String(index + 1).padStart(2, '0')}
            </span>
            <div>
              <h3 className="text-2xl font-sans font-bold text-ivory group-hover:text-champagne transition-colors">
                {project.name}
              </h3>
            </div>
          </div>
          <span className="inline-block bg-champagne/10 text-champagne font-mono text-[11px] uppercase tracking-wider px-3 py-1.5 rounded-full whitespace-nowrap self-start">
            {project.type}
          </span>
        </div>
        
        <div className="flex flex-wrap gap-2 mb-8">
          {project.stack.map((tech, i) => (
            <span key={i} className="text-ivory/60 font-mono text-[10px] uppercase px-3 py-1 rounded-full bg-obsidian border border-ivory/10 group-hover:border-champagne/20 group-hover:text-champagne/80 transition-colors">
              {tech}
            </span>
          ))}
        </div>

        <ul className="space-y-4">
          {project.highlights.map((highlight, i) => (
            <li key={i} className="flex items-start text-sm font-sans text-ivory/70 leading-relaxed">
              <span className="text-champagne/50 mr-3 mt-1 font-bold">·</span>
              {highlight}
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}
