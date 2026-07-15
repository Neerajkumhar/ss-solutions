import { useState, useEffect } from "react";
import { Navbar } from "@/components/Navbar";
import { HeroSection } from "@/components/HeroSection";
import { Footer } from "@/components/Footer";
import { GallerySection } from "@/components/GallerySection";
import { Helmet } from "react-helmet-async";
import { 
  Terminal as TermIcon, 
  Activity, 
  ShieldCheck, 
  Briefcase, 
  Users, 
  Clock, 
  Cpu, 
  ArrowUpRight,
  Zap,
  Droplets
} from "lucide-react";
import { useNavigate, Link } from "react-router-dom";
import { Interactive3DCard } from "@/components/ui/Interactive3DCard";

interface LogEntry {
  time: string;
  module: string;
  message: string;
  status: "nominal" | "info" | "warning";
}

const mockLogs: LogEntry[] = [
  { time: "08:12:45", module: "POWER", message: "Generator backup battery level calibrated. Charge at 100%.", status: "nominal" },
  { time: "08:34:10", module: "NETWORK", message: "Baseline network packet routing optimized for CCTV channels.", status: "nominal" },
  { time: "09:01:22", module: "SECURITY", message: "Access matrix verified for dispatch personnel (Tender: IND-41).", status: "nominal" },
  { time: "09:20:05", module: "HYDRAULIC", message: "Flow velocity auto-adjusted at sub-pump 3. Uptime: 2314h.", status: "nominal" },
  { time: "09:55:18", module: "STRUCTURAL", message: "Truss structural load deflection scan completed. Divergence: 0.00%.", status: "nominal" },
  { time: "10:15:30", module: "POWER", message: "Thermal imaging anomaly detected at Panel C-2: Handled.", status: "info" },
  { time: "10:44:12", module: "SANITY", message: "Air quality sanitization cycle initialized for Level 4 cleanroom.", status: "nominal" },
  { time: "11:05:01", module: "NETWORK", message: "FOC backhaul latency stabilized at 1.2ms.", status: "nominal" }
];

const Index = () => {
  const navigate = useNavigate();
  const [logs, setLogs] = useState<LogEntry[]>(mockLogs.slice(0, 4));

  // Add random log lines over time to simulate a live console
  useEffect(() => {
    const modules = ["POWER", "HYDRAULIC", "SECURITY", "NETWORK", "STRUCTURAL", "SANITY"];
    const messages = [
      "UPS power routing backup test: SUCCESS.",
      "Pipeline backflow preventive lock confirmed.",
      "Dome camera A-12 remote pan-tilt self-check: OK.",
      "Gigabit transceiver uptime check completed.",
      "Secondary water pressure valve calibrated.",
      "Housekeeping team dispatch dispatched to Zone B.",
      "Server node 04 cluster redundancy synchronized."
    ];

    const interval = setInterval(() => {
      const time = new Date().toTimeString().split(" ")[0];
      const randomModule = modules[Math.floor(Math.random() * modules.length)];
      const randomMessage = messages[Math.floor(Math.random() * messages.length)];
      
      const newEntry: LogEntry = {
        time,
        module: randomModule,
        message: randomMessage,
        status: "nominal"
      };

      setLogs((prev) => [newEntry, ...prev.slice(0, 4)]);
    }, 4500);

    return () => clearInterval(interval);
  }, []);

  return (
    <>
      <Helmet>
        <title>SS Solutions | 3D Interactive Facility Operations Center</title>
        <meta
          name="description"
          content="SS Solutions provides high-tech 3D managed services including Electrical, Plumbing, Security, IT Hardware, and government tender execution."
        />
      </Helmet>

      <div className="min-h-screen bg-background">
        <Navbar />
        
        <main>
          {/* 3D Interactive Console Hero */}
          <HeroSection />

          {/* Section: Live Terminal & Stats */}
          <section className="py-20 bg-slate-950/20 border-t border-slate-900 relative">
            <div className="container mx-auto px-4 max-w-7xl">
              
              <div className="grid lg:grid-cols-12 gap-12 items-stretch">
                
                {/* Left side: Live telemetry terminal */}
                <div className="lg:col-span-7 flex flex-col justify-between">
                  <div>
                    <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded bg-slate-900 border border-slate-800 text-[10px] font-mono text-cyan-400 mb-4 uppercase">
                      <Cpu className="w-3.5 h-3.5 animate-spin" />
                      LIVE OPERATIONS REPORTING
                    </div>
                    <h2 className="font-display text-3xl md:text-4xl font-bold mb-5 leading-tight text-white">
                      Active Telemetry Log
                    </h2>
                    <p className="text-slate-400 text-sm leading-relaxed mb-6">
                      Our facility management console tracks dispatches, calibrations, and system logs in real time. Hover over details to check network integrity or request physical technicians.
                    </p>
                  </div>

                  {/* Terminal console */}
                  <div className="hud-box bg-slate-950/80 font-mono text-xs flex-1 flex flex-col justify-between min-h-[220px]">
                    <div className="space-y-3">
                      <div className="text-[10px] text-slate-500 border-b border-slate-900 pb-2 mb-2 flex justify-between">
                        <span>SYS LOG // AUTO-UPDATE ACTIVE</span>
                        <span className="text-cyan-500 animate-pulse">● LIVE STREAM</span>
                      </div>
                      
                      {logs.map((log, idx) => (
                        <div 
                          key={idx} 
                          className="flex gap-3 leading-relaxed hover:bg-slate-900/40 p-1.5 rounded transition-colors"
                        >
                          <span className="text-slate-600">[{log.time}]</span>
                          <span className="text-cyan-400 font-semibold">[{log.module}]</span>
                          <span className="text-slate-300 flex-1">{log.message}</span>
                        </div>
                      ))}
                    </div>

                    <div className="text-[10px] text-slate-600 mt-4 border-t border-slate-900 pt-2 flex justify-between">
                      <span>CONSOLE FEED SECURED</span>
                      <span>BUFFER INDEX: NOMINAL</span>
                    </div>
                  </div>
                </div>

                {/* Right side: Operations summaries */}
                <div className="lg:col-span-5 flex flex-col justify-center">
                  <div className="grid grid-cols-2 gap-4">
                    
                    {/* Stat Item 1 */}
                    <div className="bg-slate-950/40 border border-slate-800/80 rounded-xl p-5 hover:border-cyan-500/40 transition-colors duration-300">
                      <div className="w-9 h-9 rounded bg-cyan-500/10 flex items-center justify-center text-cyan-400 mb-4 border border-cyan-500/20">
                        <Users className="w-5 h-5" />
                      </div>
                      <div className="text-3xl font-bold text-white tracking-tight">140+</div>
                      <div className="text-xs text-slate-500 font-semibold font-mono mt-1 uppercase">VERIFIED STAFF</div>
                    </div>

                    {/* Stat Item 2 */}
                    <div className="bg-slate-950/40 border border-slate-800/80 rounded-xl p-5 hover:border-cyan-500/40 transition-colors duration-300">
                      <div className="w-9 h-9 rounded bg-cyan-500/10 flex items-center justify-center text-cyan-400 mb-4 border border-cyan-500/20">
                        <ShieldCheck className="w-5 h-5" />
                      </div>
                      <div className="text-3xl font-bold text-white tracking-tight">100%</div>
                      <div className="text-xs text-slate-500 font-semibold font-mono mt-1 uppercase">SAFETY RATING</div>
                    </div>

                    {/* Stat Item 3 */}
                    <div className="bg-slate-950/40 border border-slate-800/80 rounded-xl p-5 hover:border-cyan-500/40 transition-colors duration-300">
                      <div className="w-9 h-9 rounded bg-cyan-500/10 flex items-center justify-center text-cyan-400 mb-4 border border-cyan-500/20">
                        <Briefcase className="w-5 h-5" />
                      </div>
                      <div className="text-3xl font-bold text-white tracking-tight">600+</div>
                      <div className="text-xs text-slate-500 font-semibold font-mono mt-1 uppercase">PROJECTS RESOLVED</div>
                    </div>

                    {/* Stat Item 4 */}
                    <div className="bg-slate-950/40 border border-slate-800/80 rounded-xl p-5 hover:border-cyan-500/40 transition-colors duration-300">
                      <div className="w-9 h-9 rounded bg-cyan-500/10 flex items-center justify-center text-cyan-400 mb-4 border border-cyan-500/20">
                        <Clock className="w-5 h-5" />
                      </div>
                      <div className="text-3xl font-bold text-white tracking-tight">24/7</div>
                      <div className="text-xs text-slate-500 font-semibold font-mono mt-1 uppercase">READY RESPONDERS</div>
                    </div>

                  </div>
                </div>

              </div>

            </div>
          </section>

          {/* Section: Subsystem Modules Showcase */}
          <section className="py-24 relative overflow-hidden bg-background">
            <div className="container mx-auto px-4 max-w-7xl relative z-10">
              
              <div className="text-center max-w-2xl mx-auto mb-16">
                <span className="inline-block text-cyan-400 font-mono text-xs uppercase tracking-widest mb-3">
                  INTEGRATED MODULES
                </span>
                <h2 className="font-display text-3xl md:text-5xl font-bold mb-5 text-white leading-tight">
                  Premium Facility Support
                </h2>
                <p className="text-slate-400 text-sm leading-relaxed">
                  We deploy expert teams, advanced equipment, and custom service level agreements to satisfy high-reliability operational demands.
                </p>
              </div>

              {/* Quick links to page divisions */}
              <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
                
                {/* Service Division 1 */}
                <Interactive3DCard className="h-full">
                  <div className="p-6 border border-slate-900 bg-slate-950/40 rounded-xl h-full flex flex-col justify-between group hover:border-cyan-500/40 transition-all duration-300">
                    <div>
                      <div className="w-10 h-10 rounded bg-cyan-500/10 flex items-center justify-center text-cyan-400 mb-5 border border-cyan-500/20">
                        <Zap className="w-5 h-5" />
                      </div>
                      <h3 className="font-display text-lg font-bold text-white mb-2 font-semibold">
                        Electrical Networks
                      </h3>
                      <p className="text-xs text-slate-400 leading-relaxed mb-6">
                        Qualified commercial electrician support. Thermal diagnostic scans, distribution board wiring, and emergency transformer maintenance logs.
                      </p>
                    </div>
                    <Link to="/services" className="text-xs font-mono text-cyan-400 hover:text-white flex items-center gap-1 mt-auto self-start">
                      OPEN DIVISION PORTAL <ArrowUpRight className="w-3.5 h-3.5" />
                    </Link>
                  </div>
                </Interactive3DCard>

                {/* Service Division 2 */}
                <Interactive3DCard className="h-full">
                  <div className="p-6 border border-slate-900 bg-slate-950/40 rounded-xl h-full flex flex-col justify-between group hover:border-cyan-500/40 transition-all duration-300">
                    <div>
                      <div className="w-10 h-10 rounded bg-cyan-500/10 flex items-center justify-center text-cyan-400 mb-5 border border-cyan-500/20">
                        <Droplets className="w-5 h-5" />
                      </div>
                      <h3 className="font-display text-lg font-bold text-white mb-2 font-semibold">
                        Hydraulics & Plumbing
                      </h3>
                      <p className="text-xs text-slate-400 leading-relaxed mb-6">
                        Advanced hydraulic installations, pipe pressure balancing, backflow inspections, water tanks management, and preventive drainage cleanouts.
                      </p>
                    </div>
                    <Link to="/services" className="text-xs font-mono text-cyan-400 hover:text-white flex items-center gap-1 mt-auto self-start">
                      OPEN DIVISION PORTAL <ArrowUpRight className="w-3.5 h-3.5" />
                    </Link>
                  </div>
                </Interactive3DCard>

                {/* Service Division 3 */}
                <Interactive3DCard className="h-full">
                  <div className="p-6 border border-slate-900 bg-slate-950/40 rounded-xl h-full flex flex-col justify-between group hover:border-cyan-500/40 transition-all duration-300">
                    <div>
                      <div className="w-10 h-10 rounded bg-cyan-500/10 flex items-center justify-center text-cyan-400 mb-5 border border-cyan-500/20">
                        <Cpu className="w-5 h-5" />
                      </div>
                      <h3 className="font-display text-lg font-bold text-white mb-2 font-semibold">
                        IT & CCTV Solutions
                      </h3>
                      <p className="text-xs text-slate-400 leading-relaxed mb-6">
                        Structured server racks setup, gigabit switch installations, fiber-optic splicing, commercial CCTV monitoring systems, and local networking configuration.
                      </p>
                    </div>
                    <Link to="/services" className="text-xs font-mono text-cyan-400 hover:text-white flex items-center gap-1 mt-auto self-start">
                      OPEN DIVISION PORTAL <ArrowUpRight className="w-3.5 h-3.5" />
                    </Link>
                  </div>
                </Interactive3DCard>

              </div>
            </div>
          </section>

          {/* 3D Project Roll Case Studies */}
          <GallerySection />
        </main>

        <Footer />
      </div>
    </>
  );
};

export default Index;
