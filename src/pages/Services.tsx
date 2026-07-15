import { useState } from "react";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { Helmet } from "react-helmet-async";
import { 
  Zap, 
  Droplets, 
  ShieldCheck, 
  Server, 
  FileText, 
  Hammer, 
  Sparkles, 
  Activity, 
  Sliders, 
  Settings, 
  LineChart 
} from "lucide-react";
import { Interactive3DCard } from "@/components/ui/Interactive3DCard";
import { Button } from "@/components/ui/button";
import { useNavigate } from "react-router-dom";

const services = [
  {
    id: "electrical",
    icon: Zap,
    name: "Electrical Maintenance Services",
    tagline: "High-voltage distribution, load balancing, & certified panel audits",
    description:
      "Residential, commercial, and industrial electrical installations, repair, and preventive maintenance. Specialized in HT/LT panels, UPS systems, solar array syncing, and certified insulation audits.",
    specs: ["HT/LT Panel Calibration", "Thermographic Scans", "Insulation Resistance Tests", "Automatic Source Transfer Sync"],
    telemetry: { load: "62%", volt: "415V", temp: "38°C" },
    color: "cyan"
  },
  {
    id: "plumbing",
    icon: Droplets,
    name: "Hydraulics & Plumbing Services",
    tagline: "High-pressure pump engineering, drainage flow, & reserve storage",
    description:
      "Complete commercial plumbing engineering. Heavy-duty water pump installations, chemical pipe descaling, backflow preventers installation, boiler room systems, and industrial drainage maintenance.",
    specs: ["Boiler Room System Support", "Pressure Relief Calibration", "Ultrasonic Pipe Scanning", "Grease Trap Cleansing Cycles"],
    telemetry: { pressure: "4.8 Bar", flow: "2.4 L/s", reserve: "92%" },
    color: "blue"
  },
  {
    id: "security",
    icon: ShieldCheck,
    name: "Security & Logistics Services",
    tagline: "Integrated surveillance grids, remote DVR logs, & sentry logistics",
    description:
      "Trained physical security personnel, digital surveillance deployment, and site safety logs. Real-time incident reporting, perimeter laser systems, access console maintenance, and crowd control management.",
    specs: ["CCTV Video Matrix Array", "Laser Barrier Intrusion Sync", "Biometric Console Auditing", "Emergency Dispatch Matrix"],
    telemetry: { uptime: "100%", feeds: "64/64", delay: "0.2s" },
    color: "rose"
  },
  {
    id: "it",
    icon: Server,
    name: "IT Infrastructure Solutions",
    tagline: "Structured fiber optic routing, server rack arrays, & network switches",
    description:
      "Design, deployment, and optimization of IT infrastructure. Structured CAT6/Fiber optic cabling, server rack assembly, smart CCTV network nodes routing, and local firewall installation.",
    specs: ["Fiber Splicing & DB Checks", "Redundant Router Failover", "NAS Storage Integration", "CCTV Encoding Sync"],
    telemetry: { rate: "10 Gbps", packet: "940/s", loss: "0.00%" },
    color: "cyan"
  },
  {
    id: "tender",
    icon: FileText,
    name: "Work Order & Tender Execution",
    tagline: "Private & government contract fulfillment under stringent compliance",
    description:
      "End-to-end management and execution of government and corporate tenders. Comprehensive manpower procurement, raw material logistics, safety compliance, and regulatory reports submission.",
    specs: ["Govt Tender Bid Compliance", "Civil Infrastructure Support", "Manpower Procurement Logs", "Audit Certification Sync"],
    telemetry: { status: "ACTIVE", load: "94%", active: "82 Staff" },
    color: "amber"
  },
  {
    id: "carpentry",
    icon: Hammer,
    name: "Structural Carpentry Services",
    tagline: "Custom furniture assembly, framing repairs, & timber acoustics",
    description:
      "Heavy-duty commercial carpentry services. Floor framing repairs, acoustics wood paneling, partition wall installation, custom furniture assembly, and door lock hardware installation.",
    specs: ["Drywall Framing Repairs", "Acoustic Wall Assembly", "Hardware Safety Fittings", "Furniture Refitting Logs"],
    telemetry: { stress: "NOMINAL", damp: "12%", load: "42%" },
    color: "amber"
  },
  {
    id: "housekeeping",
    icon: Sparkles,
    name: "Sanitization & Housekeeping Services",
    tagline: "Cleanroom sanitation, high-impact industrial pressure sweeps",
    description:
      "Comprehensive housekeeping and sanitization solutions. Deep cleaning, facility disinfection, post-construction cleanup, cleanroom micro-dust filtration, and garbage disposal management.",
    specs: ["Cleanroom Sanitization Cycles", "High-Impact Pressure Sweeps", "Eco-Chemical Descaling", "Facility Waste Sorting"],
    telemetry: { level: "CLASS 10", air: "98/100 AQI", cycle: "COMPLETE" },
    color: "emerald"
  }
];

export const Services = () => {
  const navigate = useNavigate();
  const [activeTab, setActiveTab] = useState<string>("all");
  const [simulatedValues, setSimulatedValues] = useState<Record<string, number>>({
    electrical: 62,
    plumbing: 78,
    security: 100,
    it: 94,
    tender: 88,
    carpentry: 72,
    housekeeping: 96,
  });

  const handleSliderChange = (serviceId: string, val: number) => {
    setSimulatedValues((prev) => ({ ...prev, [serviceId]: val }));
  };

  const filteredServices = activeTab === "all" 
    ? services 
    : services.filter(s => s.id === activeTab || (activeTab === "facilities" && ["electrical", "plumbing", "housekeeping", "carpentry"].includes(s.id)) || (activeTab === "networks" && ["it", "security", "tender"].includes(s.id)));

  return (
    <>
      <Helmet>
        <title>Services Console | SS Solutions</title>
        <meta
          name="description"
          content="Interactive console for managing and browsing SS Solutions' Electrical, Plumbing, Security, IT, Housekeeping and Carpentry divisions."
        />
      </Helmet>

      <div className="min-h-screen bg-background">
        <Navbar />

        <main className="pt-28 pb-20">
          <div className="container mx-auto px-4 max-w-7xl">
            
            {/* Header section */}
            <div className="border-b border-slate-900 pb-10 mb-12">
              <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded border border-cyan-500/20 bg-cyan-950/30 backdrop-blur-md mb-6">
                <Settings className="w-3.5 h-3.5 text-cyan-400 animate-spin" />
                <span className="text-[10px] font-mono text-cyan-300 tracking-wider">
                  SERVICES CONTROL CENTER // MODULE CONTROLLER
                </span>
              </div>
              <h1 className="font-display text-4xl md:text-5xl lg:text-6xl font-bold mb-4 text-white leading-tight">
                Integrated <span className="text-gradient">Services Console</span>
              </h1>
              <p className="text-slate-400 text-sm md:text-base max-w-3xl leading-relaxed">
                Review operational specifications, monitor telemetry indices, and adjust simulated load matrices to check real-time service capabilities across our core divisions.
              </p>
            </div>

            {/* Filter Hub Tabs */}
            <div className="flex flex-wrap gap-2 mb-10 bg-slate-950/50 border border-slate-850 p-2 rounded-lg backdrop-blur-md max-w-3xl">
              {[
                { id: "all", label: "ALL MODULES" },
                { id: "facilities", label: "FACILITY SYSTEMS" },
                { id: "networks", label: "NETWORKS & SECURITY" },
                { id: "tender", label: "CONTRACTS & TENDERS" }
              ].map((tab) => (
                <button
                  key={tab.id}
                  onClick={() => setActiveTab(tab.id)}
                  className={`px-4 py-2 rounded text-xs font-mono tracking-wider transition-all ${
                    activeTab === tab.id
                      ? "bg-cyan-500/20 text-cyan-300 border border-cyan-500/40"
                      : "bg-transparent text-slate-500 hover:text-slate-300"
                  }`}
                >
                  {tab.label}
                </button>
              ))}
            </div>

            {/* Services Grid */}
            <div className="grid md:grid-cols-2 gap-8 items-stretch">
              {filteredServices.map((service) => {
                const telemetryKeys = Object.keys(service.telemetry);
                return (
                  <Interactive3DCard key={service.id}>
                    <div className="relative border border-slate-900 bg-slate-950/45 p-6 rounded-xl h-full flex flex-col justify-between hover:border-cyan-500/40 transition-all duration-300">
                      
                      {/* Scanline Effect */}
                      <div className="absolute inset-0 scanline opacity-[0.08] pointer-events-none" />

                      {/* Card Top: Title & Icon */}
                      <div>
                        <div className="flex justify-between items-start mb-6">
                          <div className="w-11 h-11 rounded bg-cyan-500/10 flex items-center justify-center text-cyan-400 border border-cyan-500/20">
                            <service.icon className="w-6 h-6" />
                          </div>
                          
                          {/* Live Telemetry Display */}
                          <div className="text-[10px] font-mono text-slate-500 border border-slate-800 bg-slate-950 rounded px-2.5 py-1">
                            <div className="text-slate-600 mb-0.5 text-right font-bold uppercase">LIVE READOUT</div>
                            <div className="flex gap-2">
                              {telemetryKeys.map((key) => (
                                <span key={key} className="text-slate-300">
                                  {key.toUpperCase()}: <span className="text-cyan-400 font-semibold">{service.telemetry[key as keyof typeof service.telemetry]}</span>
                                </span>
                              ))}
                            </div>
                          </div>
                        </div>

                        <h2 className="font-display text-2xl font-bold text-white mb-1.5">{service.name}</h2>
                        <p className="text-xs font-mono text-cyan-400/80 mb-4">{service.tagline}</p>
                        
                        <p className="text-slate-400 text-xs leading-relaxed mb-6">
                          {service.description}
                        </p>

                        {/* Specs Grid */}
                        <div className="border-t border-slate-900 pt-4 mb-6">
                          <div className="text-[10px] font-mono text-slate-500 tracking-wider mb-2.5 uppercase">SYSTEM DETAILS:</div>
                          <div className="grid grid-cols-2 gap-2 text-[10px] font-mono text-slate-300">
                            {service.specs.map((spec) => (
                              <div key={spec} className="flex items-center gap-1.5">
                                <span className="w-1.5 h-1.5 rounded-full bg-cyan-500/80" />
                                <span>{spec}</span>
                              </div>
                            ))}
                          </div>
                        </div>
                      </div>

                      {/* Interactive Diagnostic Slider */}
                      <div className="border-t border-slate-900 pt-4 mt-auto">
                        <div className="flex justify-between items-center text-[10px] font-mono text-slate-500 mb-2">
                          <span className="flex items-center gap-1">
                            <Sliders className="w-3.5 h-3.5 text-cyan-500" />
                            SIMULATED WORKLOAD LOADOUT:
                          </span>
                          <span className="text-cyan-400 font-bold">{simulatedValues[service.id]}%</span>
                        </div>
                        <input
                          type="range"
                          min="0"
                          max="100"
                          value={simulatedValues[service.id]}
                          onChange={(e) => handleSliderChange(service.id, parseInt(e.target.value))}
                          className="w-full h-1 bg-slate-900 rounded-lg appearance-none cursor-pointer accent-cyan-500 focus:outline-none"
                        />

                        {/* Order dispatch CTA */}
                        <div className="mt-4 flex justify-between items-center pt-2">
                          <div className="flex items-center gap-1 text-[9px] font-mono text-slate-600">
                            <Activity className="w-3 h-3 text-emerald-500 animate-pulse" />
                            DISPATCH DELAY: ~12 MINUTES
                          </div>
                          <Button 
                            variant="hero" 
                            size="sm" 
                            onClick={() => navigate("/consultation")}
                            className="bg-cyan-500/10 hover:bg-cyan-500/20 text-cyan-400 border border-cyan-500/30 hover:border-cyan-500 font-mono text-[9px] h-7 px-3"
                          >
                            DISPATCH OPERATOR
                          </Button>
                        </div>
                      </div>

                    </div>
                  </Interactive3DCard>
                );
              })}
            </div>

          </div>
        </main>

        <Footer />
      </div>
    </>
  );
};

export default Services;
