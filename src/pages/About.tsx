import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { Helmet } from "react-helmet-async";
import { 
  Users, 
  ShieldCheck, 
  Briefcase, 
  Clock, 
  Activity, 
  Award, 
  CheckCircle2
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

      <div className="min-h-screen bg-white text-slate-900">
        <Navbar />

        <main className="pt-28 pb-20">
          <div className="container mx-auto px-4 max-w-7xl">
            
            {/* Header section */}
            <div className="border-b border-slate-100 pb-10 mb-12">
              <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full border border-slate-200 bg-slate-50 mb-6">
                <Activity className="w-3.5 h-3.5 text-blue-600" />
                <span className="text-[10px] font-mono text-slate-600 font-bold uppercase tracking-wider">
                  Company Profile & Operations
                </span>
              </div>
              <h1 className="font-display text-4xl md:text-5xl lg:text-6xl font-bold mb-4 text-slate-900 leading-tight">
                Operations & <span className="text-gradient">Credentials</span>
              </h1>
              <p className="text-slate-500 text-sm md:text-base max-w-3xl leading-relaxed">
                SS Solutions delivers commercial and government facility operations. We combine background-verified manpower, deep regulatory compliance, and 24/7 dispatch capabilities.
              </p>
            </div>

            {/* Core Details Grid */}
            <div className="grid lg:grid-cols-12 gap-12 items-start mb-20">
              
              {/* Left Column: Core Description */}
              <div className="lg:col-span-7 flex flex-col justify-center">
                <h2 className="font-display text-2xl md:text-3xl font-bold mb-6 text-slate-900 leading-snug">
                  Integrated Resource & Operations Management
                </h2>
                <div className="space-y-4 text-slate-500 text-sm leading-relaxed">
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
                <div className="grid grid-cols-3 gap-4 mt-8 bg-slate-50 border border-slate-100 p-5 rounded-xl text-slate-800">
                  <div className="text-center border-r border-slate-200 pr-2">
                    <div className="text-2xl font-bold text-blue-600">140+</div>
                    <div className="text-[9px] font-mono text-slate-500 font-semibold tracking-wider uppercase mt-1">Acres Maintained</div>
                  </div>
                  <div className="text-center border-r border-slate-200 px-2">
                    <div className="text-2xl font-bold text-blue-600">12 min</div>
                    <div className="text-[9px] font-mono text-slate-500 font-semibold tracking-wider uppercase mt-1">Avg Response</div>
                  </div>
                  <div className="text-center pl-2">
                    <div className="text-2xl font-bold text-blue-600">ISO</div>
                    <div className="text-[9px] font-mono text-slate-500 font-semibold tracking-wider uppercase mt-1">Safety Compliant</div>
                  </div>
                </div>
              </div>

              {/* Right Column: Visual Dashboard */}
              <div className="lg:col-span-5">
                <div className="bg-white border border-slate-100 rounded-xl p-6 shadow-sm relative overflow-hidden">
                  
                  <h3 className="font-display text-base font-bold text-slate-900 border-b border-slate-100 pb-3 mb-4">
                    Compliance & Safety Checklist
                  </h3>

                  <div className="space-y-4 text-xs text-slate-600 font-medium">
                    <div className="flex items-center gap-3">
                      <CheckCircle2 className="w-5 h-5 text-emerald-600 flex-shrink-0" />
                      <span>100% Background-Verified Staff Deployment</span>
                    </div>
                    <div className="flex items-center gap-3">
                      <CheckCircle2 className="w-5 h-5 text-emerald-600 flex-shrink-0" />
                      <span>Certified HT/LT Grid Power Calibration Checks</span>
                    </div>
                    <div className="flex items-center gap-3">
                      <CheckCircle2 className="w-5 h-5 text-emerald-600 flex-shrink-0" />
                      <span>On-site Security Protocols & Logistics Compliance</span>
                    </div>
                    <div className="flex items-center gap-3">
                      <CheckCircle2 className="w-5 h-5 text-emerald-600 flex-shrink-0" />
                      <span>Civil Project Execution Audits Completed Early</span>
                    </div>
                    <div className="flex items-center gap-3">
                      <CheckCircle2 className="w-5 h-5 text-emerald-600 flex-shrink-0" />
                      <span>Standard Equipment Isolation Thermal Auditing</span>
                    </div>
                  </div>

                  {/* Certifications badge */}
                  <div className="mt-8 border-t border-slate-100 pt-5 flex items-center gap-4">
                    <Award className="w-9 h-9 text-blue-600 flex-shrink-0" />
                    <div>
                      <h4 className="font-display text-sm font-bold text-slate-900 leading-tight">ISO 9001:2015 & ISO 45001 Certified</h4>
                      <p className="text-[10px] text-slate-400 mt-0.5 leading-snug">Certified management systems for safety compliance & quality assurance.</p>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Core Values grid */}
            <div className="border-t border-slate-100 pt-16">
              <h2 className="font-display text-3xl font-bold mb-10 text-slate-900 text-center leading-tight">
                Our Operational Foundation
              </h2>

              <div className="grid md:grid-cols-2 gap-8">
                {values.map((v, idx) => (
                  <Interactive3DCard key={idx}>
                    <div className="p-6 border border-slate-100 bg-white rounded-xl h-full flex items-start gap-4 hover:shadow-md transition-all duration-300">
                      <div className="w-10 h-10 rounded bg-blue-50 flex items-center justify-center text-blue-600 border border-blue-100 flex-shrink-0">
                        <v.icon className="w-5 h-5" />
                      </div>
                      <div>
                        <h3 className="font-display text-lg font-bold text-slate-900 mb-2">{v.title}</h3>
                        <p className="text-xs text-slate-500 leading-relaxed">{v.description}</p>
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
