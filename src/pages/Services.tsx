import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { Helmet } from "react-helmet-async";
import { 
  Zap, 
  Server, 
  ShieldCheck, 
  Settings, 
  FileText, 
  Hammer, 
  Clock 
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { useNavigate } from "react-router-dom";

export const Services = () => {
  const navigate = useNavigate();

  return (
    <>
      <Helmet>
        <title>Services | SS Solutions</title>
        <meta
          name="description"
          content="Explore SS Solutions' Electrical, Plumbing, Security, IT, Housekeeping and Carpentry divisions."
        />
      </Helmet>

      <div className="min-h-screen bg-white text-slate-900">
        <Navbar />

        <main className="pt-28 pb-20">
          <div className="container mx-auto px-4 max-w-7xl">
            
            {/* Header section */}
            <div className="pb-10 mb-12">
              <span className="inline-block text-amber-500 font-mono text-xs uppercase tracking-wider mb-3 font-semibold">
                OUR CORE FOCUS
              </span>
              <h1 className="font-display text-4xl md:text-5xl lg:text-6xl font-bold mb-4 text-slate-900 leading-tight">
                Integrated Engineering & <br className="hidden sm:block" /> Facility Management Services
              </h1>
              <p className="text-slate-500 text-sm md:text-base max-w-3xl leading-relaxed">
                Delivering modular engineering, robust IT infrastructure, and comprehensive facility management for enterprise and government sectors. We build and maintain the backbones of modern operations.
              </p>
            </div>

            {/* Row 1 Grid: Electrical Services, Electrician Image, IT Infrastructure */}
            <div className="grid lg:grid-cols-3 gap-6 items-stretch mb-8">
              
              {/* Column 1: Electrical Services Card */}
              <div className="bg-white border border-slate-150 rounded-xl p-8 flex flex-col justify-between hover:shadow-md transition-all duration-300">
                <div>
                  <div className="w-10 h-10 rounded bg-slate-50 border border-slate-200 flex items-center justify-center text-slate-600 mb-6">
                    <Zap className="w-5 h-5 text-amber-500" />
                  </div>
                  <h3 className="font-display text-2xl font-bold text-slate-900 mb-6">Electrical Services</h3>
                  <ul className="space-y-4">
                    {[
                      "HT/LT Panel Installation & Maintenance",
                      "Industrial Wiring & Cable Trays",
                      "Transformer & Switchgear Operations",
                      "UPS & Battery Bank Systems"
                    ].map((item) => (
                      <li key={item} className="flex items-center gap-3 text-sm text-slate-600">
                        <span className="w-2 h-2 rounded-full bg-amber-500 flex-shrink-0" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>

              {/* Column 2: Electrician Image Card */}
              <div className="rounded-xl overflow-hidden shadow-sm hover:shadow-md transition-all duration-300">
                <img 
                  src="/electrician.png" 
                  alt="Electrician working on electrical panel" 
                  className="w-full h-full object-cover min-h-[350px]" 
                />
              </div>

              {/* Column 3: IT Infrastructure (Image + Card) */}
              <div className="flex flex-col gap-6">
                <div className="rounded-xl overflow-hidden h-[180px] shadow-sm hover:shadow-md transition-all duration-300">
                  <img 
                    src="/it_infrastructure.png" 
                    alt="Neat IT network cabling server racks" 
                    className="w-full h-full object-cover" 
                  />
                </div>
                <div className="bg-white border border-slate-150 rounded-xl p-6 flex flex-col justify-between flex-grow hover:shadow-md transition-all duration-300">
                  <div>
                    <div className="w-10 h-10 rounded bg-slate-50 border border-slate-200 flex items-center justify-center text-slate-600 mb-4">
                      <Server className="w-5 h-5 text-blue-500" />
                    </div>
                    <h3 className="font-display text-lg font-bold text-slate-900 mb-4">IT Infrastructure</h3>
                    <ul className="space-y-3">
                      {[
                        "Server Rack Assembly & Management",
                        "Structured Cabling (OFC/Copper)",
                        "Network Routing & Switching"
                      ].map((item) => (
                        <li key={item} className="flex items-center gap-2.5 text-xs text-slate-600">
                          <span className="w-1.5 h-1.5 rounded-full bg-blue-500 flex-shrink-0" />
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              </div>

            </div>

            {/* Row 2 Grid: Security Services, Facility Management, Government Projects */}
            <div className="grid md:grid-cols-3 gap-6 mb-8">
              
              {/* Security Services */}
              <div className="bg-white border border-slate-150 rounded-xl p-6 hover:shadow-md transition-all duration-300">
                <div className="w-10 h-10 rounded bg-slate-50 border border-slate-200 flex items-center justify-center text-slate-600 mb-4">
                  <ShieldCheck className="w-5 h-5 text-emerald-500" />
                </div>
                <h3 className="font-display text-lg font-bold text-slate-900 mb-4">Security Services</h3>
                <ul className="space-y-3">
                  {[
                    "IP CCTV Camera Design & Installation",
                    "Access Control Systems",
                    "Fire Alarm & Suppression Integration",
                    "Perimeter Intrusion Detection"
                  ].map((item) => (
                    <li key={item} className="flex items-center gap-2.5 text-xs text-slate-600">
                      <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 flex-shrink-0" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Facility Management */}
              <div className="bg-white border border-slate-150 rounded-xl p-6 hover:shadow-md transition-all duration-300">
                <div className="w-10 h-10 rounded bg-slate-50 border border-slate-200 flex items-center justify-center text-slate-600 mb-4">
                  <Settings className="w-5 h-5 text-cyan-500" />
                </div>
                <h3 className="font-display text-lg font-bold text-slate-900 mb-4">Facility Management</h3>
                <ul className="space-y-3">
                  {[
                    "Comprehensive HVAC Maintenance",
                    "Utilities & Facility Operations",
                    "Energy Consumption Optimization",
                    "24/7 On-Site Technical Support"
                  ].map((item) => (
                    <li key={item} className="flex items-center gap-2.5 text-xs text-slate-600">
                      <span className="w-1.5 h-1.5 rounded-full bg-cyan-500 flex-shrink-0" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Government Projects */}
              <div className="bg-white border border-slate-150 rounded-xl p-6 hover:shadow-md transition-all duration-300">
                <div className="w-10 h-10 rounded bg-slate-50 border border-slate-200 flex items-center justify-center text-slate-600 mb-4">
                  <FileText className="w-5 h-5 text-indigo-500" />
                </div>
                <h3 className="font-display text-lg font-bold text-slate-900 mb-4">Government Projects</h3>
                <ul className="space-y-3">
                  {[
                    "Public Infrastructure Development",
                    "Defence & Secure Facility Upgrades",
                    "Municipal Utility Engineering",
                    "Regulatory Compliance Evaluation"
                  ].map((item) => (
                    <li key={item} className="flex items-center gap-2.5 text-xs text-slate-600">
                      <span className="w-1.5 h-1.5 rounded-full bg-indigo-500 flex-shrink-0" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>

            </div>

            {/* Row 3: Plumbing, Civil & Industrial Maintenance Card */}
            <div className="bg-white border border-slate-150 rounded-xl p-8 mb-16 hover:shadow-md transition-all duration-300 relative overflow-hidden">
              <div className="flex flex-wrap gap-4 items-center mb-6">
                <div className="w-10 h-10 rounded bg-slate-50 border border-slate-200 flex items-center justify-center text-slate-600">
                  <Hammer className="w-5 h-5 text-sky-500" />
                </div>
                <div className="w-10 h-10 rounded bg-slate-50 border border-slate-200 flex items-center justify-center text-slate-600">
                  <Settings className="w-5 h-5 text-slate-500" />
                </div>
              </div>
              
              <h3 className="font-display text-2xl font-bold text-slate-900 mb-4">Plumbing, Civil & Industrial Maintenance</h3>
              <p className="text-slate-500 text-sm leading-relaxed mb-6 max-w-3xl font-medium">
                We offer robust and structured management solutions designed for high-stress industrial environments that demand preventive maintenance schedules integrated seamlessly.
              </p>

              <div className="grid sm:grid-cols-2 gap-4 border-t border-slate-100 pt-6">
                <ul className="space-y-3">
                  {[
                    "Industrial Piping Networks",
                    "Water Treatment Plant Maintenance"
                  ].map((item) => (
                    <li key={item} className="flex items-center gap-3 text-sm text-slate-600">
                      <span className="w-2 h-2 rounded-full bg-sky-500 flex-shrink-0" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
                <ul className="space-y-3">
                  {[
                    "Structural Concrete Repairs",
                    "Heavy Machinery Foundation works"
                  ].map((item) => (
                    <li key={item} className="flex items-center gap-3 text-sm text-slate-600">
                      <span className="w-2 h-2 rounded-full bg-sky-500 flex-shrink-0" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            {/* Section: Annual Maintenance Contracts (AMC) */}
            <div className="bg-[#030712] rounded-2xl border border-slate-900 p-8 md:p-12 text-white overflow-hidden relative">
              <div className="absolute inset-0 bg-[linear-gradient(to_right,#ffffff02_1px,transparent_1px),linear-gradient(to_bottom,#ffffff02_1px,transparent_1px)] bg-[size:32px_32px] pointer-events-none" />
              
              <div className="grid md:grid-cols-12 gap-8 items-center relative z-10">
                <div className="md:col-span-7">
                  <span className="inline-block text-amber-500 font-mono text-xs uppercase tracking-wider mb-3 font-semibold">
                    SYSTEMATIC ASSURANCE
                  </span>
                  <h3 className="font-display text-3xl md:text-4xl font-bold mb-4 text-white leading-tight">
                    Annual Maintenance Contracts <br className="hidden sm:block" /> (AMC)
                  </h3>
                  <p className="text-slate-400 text-sm leading-relaxed mb-8 max-w-xl">
                    Secure your operational continuity with our comprehensive AMC packages. We provide predictive maintenance, priority incident response, and full lifecycle management for your critical assets.
                  </p>
                  <div className="flex flex-wrap gap-4">
                    <Button 
                      onClick={() => navigate("/consultation")}
                      className="bg-amber-500 hover:bg-amber-600 text-slate-950 font-bold text-xs tracking-wider px-6 h-11"
                    >
                      REQUEST PROPOSAL
                    </Button>
                    <Button 
                      variant="outline"
                      onClick={() => navigate("/contact")}
                      className="border-slate-800 bg-transparent text-slate-300 hover:bg-slate-900 hover:text-white font-bold text-xs tracking-wider px-6 h-11"
                    >
                      CHAT WITH HUMANS
                    </Button>
                  </div>
                </div>

                <div className="md:col-span-5">
                  <div className="bg-slate-900/40 backdrop-blur-md border border-slate-800/80 rounded-xl p-6">
                    <h4 className="font-display text-sm font-bold text-amber-500 mb-6 uppercase tracking-wider">AMC Benefits</h4>
                    <ul className="space-y-4 text-xs font-medium text-slate-300">
                      {[
                        "Guaranteed SLA response under 4 hours",
                        "Preventive maintenance scheduling model",
                        "Priority access to skilled technician directory"
                      ].map((benefit) => (
                        <li key={benefit} className="flex items-start gap-3">
                          <span className="w-2 h-2 rounded bg-amber-500 mt-1.5 flex-shrink-0" />
                          <span>{benefit}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              </div>
            </div>

          </div>
        </main>

        <Footer />
      </div>
    </>
  );
};

export default Services;
