import { useEffect, useRef, useState } from "react";
import { Users, Award, Briefcase, Clock, ShieldCheck } from "lucide-react";

const stats = [
  { 
    icon: Users, 
    title: "Skilled & Verified Workforce",
    description: "Trained electricians, plumbers, security staff, and IT technicians with proper verification.",
    number: "01",
  },
  { 
    icon: Award, 
    title: "Quality-First Approach",
    description: "Every project handled with safety standards, proper tools, and professional execution.",
    number: "02",
  },
  { 
    icon: Briefcase, 
    title: "Multi-Service Expertise",
    description: "Electrical, plumbing, security, IT hardware, and tender execution — all under one roof.",
    number: "03",
  },
  { 
    icon: Clock, 
    title: "24/7 Service Readiness",
    description: "Always prepared to respond quickly for maintenance and operational requirements.",
    number: "04",
  },
];

export const AboutSection = () => {
  const sectionRef = useRef<HTMLElement>(null);
  const [isInView, setIsInView] = useState(false);

  useEffect(() => {
    const section = sectionRef.current;
    if (!section) return;

    // Trigger animation when the section enters 10% into the viewport, and hide when it leaves
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsInView(true);
        } else {
          setIsInView(false);
        }
      },
      {
        threshold: 0.1,
      }
    );

    observer.observe(section);

    return () => {
      observer.disconnect();
    };
  }, []);

  return (
    <section id="about" ref={sectionRef} className="py-20 md:py-32 section-gradient overflow-hidden bg-slate-50/20">
      <div className="container mx-auto px-4 max-w-7xl">
        <div className="grid lg:grid-cols-12 gap-12 lg:gap-16 items-center">
          
          {/* Left Column: Content & Bottom Stats Bar */}
          <div className="lg:col-span-5 relative z-20">
            {/* Badge */}
            <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full border border-slate-200 bg-slate-100 mb-6">
              <span className="w-1.5 h-1.5 rounded-full bg-slate-900" />
              <span className="text-xs text-slate-800 font-semibold uppercase tracking-wider">
                About Us
              </span>
            </div>

            {/* Headline */}
            <h2 className="font-display text-3xl md:text-4xl lg:text-5xl font-bold mb-5 text-slate-900 leading-tight">
              Your Trusted Partner for <span className="text-slate-950 font-extrabold">Complete</span> Solutions
            </h2>

            {/* Paragraphs */}
            <p className="text-slate-600 text-[15px] leading-relaxed mb-5">
              SS Solutions is a multi-service professional company delivering reliable 
              maintenance, security, and IT infrastructure solutions. We specialize in 
              electrical and plumbing maintenance, security services, IT hardware deployment, 
              and complete work order and tender fulfillment for government and private sectors.
            </p>
            <p className="text-slate-600 text-[15px] leading-relaxed">
              Our focus is quality, safety, and long-term performance. With a team of 
              certified professionals and a commitment to excellence, we ensure every 
              project meets the highest standards of quality and compliance.
            </p>

            {/* Bottom Stats Card */}
            <div className="bg-white shadow-[0_8px_30px_rgb(0,0,0,0.015)] border border-slate-100 rounded-2xl p-6 mt-10 grid grid-cols-4 gap-4 relative z-20">
              {/* Stat 1 */}
              <div className="text-center">
                <div className="w-10 h-10 rounded-full bg-slate-50 flex items-center justify-center mx-auto mb-2 text-slate-900 border border-slate-100">
                  <Users className="w-5 h-5" />
                </div>
                <div className="text-xl font-bold text-slate-900">100+</div>
                <div className="text-[10px] text-slate-500 font-semibold mt-1 leading-snug">Skilled Professionals</div>
              </div>
              {/* Stat 2 */}
              <div className="text-center">
                <div className="w-10 h-10 rounded-full bg-slate-50 flex items-center justify-center mx-auto mb-2 text-slate-900 border border-slate-100">
                  <ShieldCheck className="w-5 h-5" />
                </div>
                <div className="text-xl font-bold text-slate-900">100%</div>
                <div className="text-[10px] text-slate-500 font-semibold mt-1 leading-snug">Quality & Safety Focus</div>
              </div>
              {/* Stat 3 */}
              <div className="text-center">
                <div className="w-10 h-10 rounded-full bg-slate-50 flex items-center justify-center mx-auto mb-2 text-slate-900 border border-slate-100">
                  <Briefcase className="w-5 h-5" />
                </div>
                <div className="text-xl font-bold text-slate-900">500+</div>
                <div className="text-[10px] text-slate-500 font-semibold mt-1 leading-snug">Projects Completed</div>
              </div>
              {/* Stat 4 */}
              <div className="text-center">
                <div className="w-10 h-10 rounded-full bg-slate-50 flex items-center justify-center mx-auto mb-2 text-slate-900 border border-slate-100">
                  <Clock className="w-5 h-5" />
                </div>
                <div className="text-xl font-bold text-slate-900">24/7</div>
                <div className="text-[10px] text-slate-500 font-semibold mt-1 leading-snug">Service Readiness</div>
              </div>
            </div>
          </div>

          {/* Right Column: Cards (Auto-appearing one-by-one on scroll) */}
          <div className="lg:col-span-7 grid grid-cols-1 gap-5 py-6">
            {stats.map((stat, index) => {
              return (
                <div 
                  key={stat.title} 
                  className="w-full"
                  style={{
                    opacity: isInView ? 1 : 0,
                    transform: isInView ? "translateY(0)" : "translateY(40px)",
                    transition: isInView
                      ? "opacity 0.8s cubic-bezier(0.16, 1, 0.3, 1), transform 0.8s cubic-bezier(0.16, 1, 0.3, 1)"
                      : "opacity 0.3s ease, transform 0.3s ease",
                    transitionDelay: isInView ? `${index * 800}ms` : "0ms",
                    willChange: "transform, opacity"
                  }}
                >
                  <div className="bg-white border border-slate-100 shadow-[0_4px_25px_rgb(0,0,0,0.01)] rounded-2xl overflow-hidden hover:shadow-[0_12px_35px_rgb(0,0,0,0.04)] transition-all duration-300 flex items-stretch min-h-[120px]">
                    
                    {/* Left Ribbon with Slanted Point */}
                    <div 
                      className="w-20 md:w-24 flex items-center justify-center flex-shrink-0 bg-slate-900"
                      style={{
                        clipPath: "polygon(0 0, 78% 0, 100% 50%, 78% 100%, 0 100%)"
                      }}
                    >
                      <stat.icon className="w-7 h-7 text-white" />
                    </div>

                    {/* Middle Description */}
                    <div className="flex-1 py-5 px-6 flex flex-col justify-center">
                      <h3 className="font-display text-base md:text-lg font-bold text-slate-900 mb-1 leading-snug">
                        {stat.title}
                      </h3>
                      <p className="text-xs md:text-sm text-slate-500 leading-relaxed">
                        {stat.description}
                      </p>
                    </div>

                    {/* Right Number and Grid dots */}
                    <div className="pr-6 md:pr-8 pl-2 flex flex-col items-end justify-center select-none flex-shrink-0">
                      <span className="font-display text-3xl font-bold tracking-tight text-slate-200">
                        {stat.number}
                      </span>
                      
                      {/* 3x4 Grid dots */}
                      <svg 
                        className="w-5 h-7 mt-1.5 text-slate-200" 
                        viewBox="0 0 24 32" 
                        fill="currentColor"
                      >
                        <circle cx="4" cy="4" r="1.8" />
                        <circle cx="12" cy="4" r="1.8" />
                        <circle cx="20" cy="4" r="1.8" />
                        
                        <circle cx="4" cy="12" r="1.8" />
                        <circle cx="12" cy="12" r="1.8" />
                        <circle cx="20" cy="12" r="1.8" />
                        
                        <circle cx="4" cy="20" r="1.8" />
                        <circle cx="12" cy="20" r="1.8" />
                        <circle cx="20" cy="20" r="1.8" />
                        
                        <circle cx="4" cy="28" r="1.8" />
                        <circle cx="12" cy="28" r="1.8" />
                        <circle cx="20" cy="28" r="1.8" />
                      </svg>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
};
