import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { Helmet } from "react-helmet-async";
import { 
  Users, 
  ShieldCheck, 
  Briefcase, 
  Clock, 
  Activity, 
  Cpu, 
  Award, 
  Building2, 
  HardHat 
} from "lucide-react";
import { Interactive3DCard } from "@/components/ui/Interactive3DCard";

const values = [
  {
    icon: Users,
    title: "Skilled & Verified Workforce",
    description: "Every deployment consists of certified technicians, background-verified plumbers, licensed electricians, and accredited security personnel."
  },
  {
    icon: ShieldCheck,
    title: "Quality & Safety Operations",
    description: "Strict alignment with ISO safety standards, industry guidelines, building code compliance, and thermal preventive load checks."
  },
  {
    icon: Briefcase,
    title: "Multi-Service Delivery",
    description: "A single vendor console covering HT power grids, commercial piping, server network racks, CCTV deployments, carpentry, and sanitization."
  },
  {
    icon: Clock,
    title: "24/7 Command Readiness",
    description: "Dispatcher units operating around the clock, providing rapid deployment to commercial, industrial, and government facilities."
  }
];

export const About = () => {
  return (
    <>
      <Helmet>
        <title>Operations & Credentials | SS Solutions</title>
        <meta
          name="description"
          content="Learn about SS Solutions' operational capability, certified workforce, safety certifications, and integrated facility management expertise."
        />
      </Helmet>

      <div className="min-h-screen bg-background">
        <Navbar />

        <main className="pt-28 pb-20">
          <div className="container mx-auto px-4 max-w-7xl">
            
            {/* Header section */}
            <div className="border-b border-slate-900 pb-10 mb-12">
              <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded border border-cyan-500/20 bg-cyan-950/30 backdrop-blur-md mb-6">
                <Activity className="w-3.5 h-3.5 text-cyan-400 animate-pulse" />
                <span className="text-[10px] font-mono text-cyan-300 tracking-wider">
                  SYSTEM CREDENTIALS // OPERATIONS HUB
                </span>
              </div>
              <h1 className="font-display text-4xl md:text-5xl lg:text-6xl font-bold mb-4 text-white leading-tight">
                Operations & <span className="text-gradient">Credentials</span>
              </h1>
              <p className="text-slate-400 text-sm md:text-base max-w-3xl leading-relaxed">
                SS Solutions delivers commercial and government facility operations. We combine background-verified manpower, deep regulatory compliance, and 24/7 dispatch capabilities.
              </p>
            </div>

            {/* Core Details Grid */}
            <div className="grid lg:grid-cols-12 gap-12 items-center mb-20">
              {/* Left Column: Core Description */}
              <div className="lg:col-span-6 flex flex-col justify-center">
                <h2 className="font-display text-2xl md:text-3xl font-bold mb-6 text-white leading-snug">
                  Integrated Engineering & Resource Management
                </h2>
                <div className="space-y-4 text-slate-400 text-sm leading-relaxed">
                  <p>
                    SS Solutions represents a comprehensive vendor structure, simplifying complex operations. Instead of dealing with multiple contractors for electrical boards, plumbing pipes, networks cabling, and security personnel, our clients rely on a single, synchronized hub.
                  </p>
                  <p>
                    Our focus is longevity and safety compliance. We actively service industrial factories, corporate offices, residential high-rises, and government institutions, managing civil contracts and tenders with rigorous documentation.
                  </p>
                  <p>
                    Every technician under our dispatch system undergoes background checks, background verification, and continuous training under safety guidelines, ensuring zero operational downtime.
                  </p>
                </div>

                {/* Operations Counters */}
                <div className="grid grid-cols-3 gap-4 mt-8 bg-slate-950/40 border border-slate-900 p-5 rounded-xl">
                  <div className="text-center border-r border-slate-900 pr-2">
                    <div className="text-2xl font-bold text-cyan-400">140+</div>
                    <div className="text-[9px] font-mono text-slate-500 font-semibold tracking-wider uppercase mt-1">Acres Maintained</div>
                  </div>
                  <div className="text-center border-r border-slate-900 px-2">
                    <div className="text-2xl font-bold text-cyan-400">12 min</div>
                    <div className="text-[9px] font-mono text-slate-500 font-semibold tracking-wider uppercase mt-1">Avg Response</div>
                  </div>
                  <div className="text-center pl-2">
                    <div className="text-2xl font-bold text-cyan-400">ISO</div>
                    <div className="text-[9px] font-mono text-slate-500 font-semibold tracking-wider uppercase mt-1">Safety Compliant</div>
                  </div>
                </div>
              </div>

              {/* Right Column: Visual Dashboard */}
              <div className="lg:col-span-6">
                <div className="hud-box bg-slate-950/65 border border-slate-800 rounded-xl p-6 relative overflow-hidden">
                  <div className="absolute inset-0 scanline opacity-[0.05] pointer-events-none" />
                  
                  <div className="flex justify-between items-center border-b border-slate-900 pb-3 mb-4 text-slate-300 font-mono text-xs">
                    <span className="flex items-center gap-1.5">
                      <Cpu className="w-4 h-4 text-cyan-500 animate-spin" />
                      OPERATIONS MATRIX REPORT
                    </span>
                    <span className="text-[9px] text-slate-500 font-semibold uppercase">ID: ABOUT_M-1</span>
                  </div>

                  <div className="space-y-4">
                    {/* Progress stats */}
                    <div>
                      <div className="flex justify-between font-mono text-[10px] text-slate-400 mb-1.5">
                        <span>WORKFORCE VERIFICATION STATUS</span>
                        <span className="text-cyan-400 font-bold">100% CLEAR</span>
                      </div>
                      <div className="w-full bg-slate-900 h-2 rounded-full overflow-hidden border border-slate-800/40">
                        <div className="bg-cyan-500 h-full rounded-full w-full shadow-[0_0_10px_rgba(6,182,212,0.5)]" />
                      </div>
                    </div>

                    <div>
                      <div className="flex justify-between font-mono text-[10px] text-slate-400 mb-1.5">
                        <span>GRID POWER BACKUP INTEGRITY</span>
                        <span className="text-cyan-400 font-bold">99.98% EFFECTIVE</span>
                      </div>
                      <div className="w-full bg-slate-900 h-2 rounded-full overflow-hidden border border-slate-800/40">
                        <div className="bg-cyan-500 h-full rounded-full w-[99.9%] shadow-[0_0_10px_rgba(6,182,212,0.5)]" />
                      </div>
                    </div>

                    <div>
                      <div className="flex justify-between font-mono text-[10px] text-slate-400 mb-1.5">
                        <span>SECURITY PROTOCOL ENFORCEMENT</span>
                        <span className="text-cyan-400 font-bold">MAX SECURITY</span>
                      </div>
                      <div className="w-full bg-slate-900 h-2 rounded-full overflow-hidden border border-slate-800/40">
                        <div className="bg-cyan-500 h-full rounded-full w-full shadow-[0_0_10px_rgba(6,182,212,0.5)]" />
                      </div>
                    </div>

                    <div>
                      <div className="flex justify-between font-mono text-[10px] text-slate-400 mb-1.5">
                        <span>TENDER EXECUTION DURATION DELTA</span>
                        <span className="text-cyan-400 font-bold">0.02% EARLY</span>
                      </div>
                      <div className="w-full bg-slate-900 h-2 rounded-full overflow-hidden border border-slate-800/40">
                        <div className="bg-cyan-500 h-full rounded-full w-[95%] shadow-[0_0_10px_rgba(6,182,212,0.5)]" />
                      </div>
                    </div>
                  </div>

                  {/* Certifications badge */}
                  <div className="mt-8 border-t border-slate-900 pt-5 flex items-center gap-3">
                    <Award className="w-9 h-9 text-cyan-400 flex-shrink-0" />
                    <div>
                      <h4 className="font-display text-sm font-bold text-white leading-tight">ISO 9001:2015 & ISO 45001 Certified</h4>
                      <p className="text-[10px] font-mono text-slate-500 mt-0.5 leading-snug">Certified management systems for safety compliance & quality assurance.</p>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Core Values grid */}
            <div className="border-t border-slate-900 pt-16">
              <h2 className="font-display text-3xl font-bold mb-10 text-white text-center leading-tight">
                Our Operational Foundation
              </h2>

              <div className="grid md:grid-cols-2 gap-8">
                {values.map((v, idx) => (
                  <Interactive3DCard key={idx}>
                    <div className="p-6 border border-slate-900 bg-slate-950/40 rounded-xl h-full flex items-start gap-4 hover:border-cyan-500/40 transition-colors duration-300">
                      <div className="w-10 h-10 rounded bg-cyan-500/10 flex items-center justify-center text-cyan-400 border border-cyan-500/20 flex-shrink-0">
                        <v.icon className="w-5 h-5" />
                      </div>
                      <div>
                        <h3 className="font-display text-lg font-bold text-white mb-2">{v.title}</h3>
                        <p className="text-xs text-slate-400 leading-relaxed">{v.description}</p>
                      </div>
                    </div>
                  </Interactive3DCard>
                ))}
              </div>
            </div>

          </div>
        </main>

        <Footer />
      </div>
    </>
  );
};

export default About;
