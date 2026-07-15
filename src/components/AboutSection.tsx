import { Users, Award, Briefcase, Clock, ShieldCheck } from "lucide-react";

const stats = [
  { 
    icon: Users, 
    title: "Skilled & Verified Workforce",
    description: "Licensed electricians, plumbers, security staff, and IT technicians with background checks and safety training.",
    number: "OP-01",
  },
  { 
    icon: Award, 
    title: "Quality-First Execution",
    description: "Rigorous adherence to local construction codes, utilizing certified industrial-grade equipment and materials.",
    number: "OP-02",
  },
  { 
    icon: Briefcase, 
    title: "Multi-Disciplinary Service",
    description: "Unified execution of mechanical, electrical, security, and hardware work orders under a single contract.",
    number: "OP-03",
  },
  { 
    icon: Clock, 
    title: "24/7 Dispatch Readiness",
    description: "On-call emergency response teams equipped for rapid site intervention and utility restoration.",
    number: "OP-04",
  },
];

export const AboutSection = () => {
  return (
    <section id="standards" className="py-20 md:py-28 bg-white border-t border-b border-slate-100 relative overflow-hidden">
      {/* Decorative Technical Crosshairs in section corners */}
      <div className="absolute top-8 left-8 w-4 h-4 text-slate-300 pointer-events-none select-none">
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
          <line x1="12" y1="0" x2="12" y2="24" />
          <line x1="0" y1="12" x2="24" y2="12" />
        </svg>
      </div>
      <div className="absolute top-8 right-8 w-4 h-4 text-slate-300 pointer-events-none select-none">
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
          <line x1="12" y1="0" x2="12" y2="24" />
          <line x1="0" y1="12" x2="24" y2="12" />
        </svg>
      </div>

      <div className="container mx-auto px-4 max-w-7xl relative z-10">
        <div className="grid lg:grid-cols-12 gap-12 lg:gap-16 items-center">
          
          {/* Left Column: Heading Copy & Blueprint Label Box */}
          <div className="lg:col-span-5 flex flex-col text-left items-start">
            {/* Technical Category Label */}
            <span className="text-blue-600 text-xs font-mono font-bold tracking-[0.2em] uppercase mb-4">
              SECTION 02 / STANDARD PROTOCOLS
            </span>
            
            {/* Headline */}
            <h2 className="font-display text-3xl md:text-4xl lg:text-5xl font-bold mb-6 text-slate-900 leading-tight">
              Rigorous Operational Standards
            </h2>

            {/* Paragraphs */}
            <p className="text-slate-500 text-sm leading-relaxed mb-6 font-medium">
              At SS Solutions, our operations are structured around verified manpower, code compliance, and direct accountability. We do not rely on automation overlays or algorithms — we focus on qualified professionals executing services manually to exact safety codes.
            </p>
            <p className="text-slate-500 text-sm leading-relaxed mb-8 font-medium">
              Every technician is vetted, fully equipped, and trained for on-site environments, ensuring your infrastructure is maintained to certified industrial standards.
            </p>

            {/* Blueprint Drawing Box Card (Stich / Drafting Style) */}
            <div className="w-full bg-slate-50/50 border border-slate-200 rounded-xl p-5 font-mono text-[10px] text-slate-500 space-y-2">
              <div className="flex justify-between border-b border-slate-200 pb-2">
                <span className="font-bold text-slate-700">DOCUMENT ID</span>
                <span>SS-OP-STD-2026</span>
              </div>
              <div className="flex justify-between border-b border-slate-200 pb-2">
                <span className="font-bold text-slate-700">TOLERANCE / CODE</span>
                <span>ISO 9001 / NEC COMPLIANT</span>
              </div>
              <div className="flex justify-between border-b border-slate-200 pb-2">
                <span className="font-bold text-slate-700">WORKFORCE SAFETY</span>
                <span>OSHA CERTIFIED MANUAL PROCESS</span>
              </div>
              <div className="flex justify-between pt-1">
                <span className="font-bold text-slate-700">AUDIT VERIFICATION</span>
                <span className="text-blue-600 font-bold">✓ 100% COMPLIANT</span>
              </div>
            </div>
          </div>

          {/* Right Column: 4 Clean Blueprint Cards */}
          <div className="lg:col-span-7 grid md:grid-cols-2 gap-6 w-full">
            {stats.map((stat) => (
              <div 
                key={stat.title} 
                className="bg-white border border-slate-200 rounded-xl p-6 shadow-sm hover:shadow-md hover:border-blue-300 transition-all duration-300 flex flex-col justify-between min-h-[190px] relative group"
              >
                {/* Tiny corner stich lines */}
                <div className="absolute top-2 right-2 text-slate-300 font-mono text-[8px] tracking-tight group-hover:text-blue-500 transition-colors">
                  {stat.number}
                </div>

                <div>
                  <div className="w-10 h-10 rounded-lg bg-slate-50 border border-slate-200 flex items-center justify-center text-slate-700 mb-5 group-hover:bg-blue-50 group-hover:border-blue-200 group-hover:text-blue-600 transition-all">
                    <stat.icon className="w-5 h-5" />
                  </div>
                  
                  <h3 className="font-display text-base font-bold text-slate-900 mb-2">
                    {stat.title}
                  </h3>
                  
                  <p className="text-slate-500 text-xs leading-relaxed font-medium">
                    {stat.description}
                  </p>
                </div>
              </div>
            ))}
          </div>

        </div>
      </div>
    </section>
  );
};
