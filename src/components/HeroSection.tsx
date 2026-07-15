import { useState, useEffect } from "react";
import { Button } from "@/components/ui/button";
import { 
  ArrowRight, 
  Terminal, 
  Activity, 
  Zap, 
  Droplets, 
  ShieldAlert, 
  Server, 
  Cpu, 
  Layers 
} from "lucide-react";
import { useNavigate } from "react-router-dom";
import { Infrastructure3DCanvas } from "./Infrastructure3DCanvas";

interface TelemetryData {
  title: string;
  status: string;
  metric1: string;
  metric2: string;
  metric3: string;
  color: string;
  details: string;
}

const layerTelemetry: Record<string, TelemetryData> = {
  all: {
    title: "Facility Core Systems",
    status: "SYSTEM HEALTH NOMINAL // 100% DISPATCH READINESS",
    metric1: "ACTIVE STAFF: 142",
    metric2: "RESPONSE TIME: <12 MIN",
    metric3: "SYSTEM OVERVIEW: SYNCED",
    color: "text-cyan-400 border-cyan-500/20",
    details: "Displaying overlay of all integrated infrastructure networks. Toggle specific channels below to inspect plumbing, power grid, data networks, or security matrices."
  },
  electrical: {
    title: "Electrical Grid Console",
    status: "POWER SYSTEM HEALTH NOMINAL",
    metric1: "CORE VOLTAGE: 415V AC",
    metric2: "GRID LOAD: 64.2% NOMINAL",
    metric3: "SOLAR YIELD: +18.4 kW/h",
    color: "text-amber-400 border-amber-500/20",
    details: "Preventive load-balancing active. Certified engineers on standby for backup UPS, distribution panel calibration, thermal scanning, and commercial power maintenance."
  },
  plumbing: {
    title: "Plumbing & Conduits Matrix",
    status: "HYDRAULIC PRESSURE STABLE",
    metric1: "PUMP HEAD: 4.8 BAR",
    metric2: "FLOW VELOCITY: 2.4 M/S",
    metric3: "RESERVE TANK: 92% CAPACITY",
    color: "text-blue-400 border-blue-500/20",
    details: "Drainage backflow preventers engaged. Scheduled pipeline audits, boiler descaling, and high-pressure jetting services are actively logged under contract."
  },
  security: {
    title: "Security Core Command",
    status: "SURVEILLANCE & LOGISTICS: ACTIVE",
    metric1: "ACTIVE CAMERAS: 64/64",
    metric2: "SENTRY UNITS: DISPATCHED",
    metric3: "PERIMETER SHIELD: SECURE",
    color: "text-rose-400 border-rose-500/20",
    details: "Closed-circuit feeds, digital DVR telemetry, and physical security guards synchronized. Immediate incident logging & remote surveillance response active."
  },
  it: {
    title: "IT Infrastructure Core",
    status: "DATA ROUTING CHANNEL OPTIMIZED",
    metric1: "FIBER BACKHAUL: 10 Gbps",
    metric2: "NETWORK UPTIME: 99.998%",
    metric3: "CCTV ENCODING: ACTIVE",
    color: "text-cyan-400 border-cyan-500/20",
    details: "Fiber backbone linking server nodes to local transponders. Providing structured cabling, networking device installations, server setup, and smart CCTV management."
  }
};

export const HeroSection = () => {
  const navigate = useNavigate();
  const [selectedLayer, setSelectedLayer] = useState<string>("all");
  const [telemetry, setTelemetry] = useState<TelemetryData>(layerTelemetry.all);

  useEffect(() => {
    setTelemetry(layerTelemetry[selectedLayer] || layerTelemetry.all);
  }, [selectedLayer]);

  return (
    <section className="relative min-h-screen flex items-center justify-center hero-gradient overflow-hidden pt-28 pb-16">
      {/* Background Matrix Grid */}
      <div className="absolute inset-0 bg-[linear-gradient(rgba(255,255,255,0.003)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.003)_1px,transparent_1px)] bg-[size:50px_50px] opacity-40 pointer-events-none" />
      
      {/* Laser Scanning Line Effect */}
      <div className="absolute inset-x-0 top-0 h-[2px] bg-gradient-to-r from-transparent via-cyan-500/35 to-transparent blur-sm pointer-events-none animate-pulse" />

      <div className="container mx-auto px-4 relative z-10 max-w-7xl">
        <div className="grid lg:grid-cols-12 gap-12 items-center">
          
          {/* Left Column: Command Hub Text Controls */}
          <div className="lg:col-span-6 flex flex-col text-left">
            {/* Tech Console Badge */}
            <div className="inline-flex items-center gap-2 self-start px-3 py-1.5 rounded border border-cyan-500/20 bg-cyan-950/30 backdrop-blur-md mb-6 animate-fade-up">
              <Terminal className="w-3.5 h-3.5 text-cyan-400 animate-pulse" />
              <span className="text-[10px] font-mono text-cyan-300 tracking-wider">
                CORE STATUS // INFRASTRUCTURE COGNIZANT
              </span>
            </div>

            {/* Headline */}
            <h1 className="font-display text-4xl md:text-5xl lg:text-6xl font-bold mb-6 animate-fade-up animation-delay-200 leading-tight">
              Futuristic Care for{" "}
              <span className="text-gradient font-extrabold tracking-tight">Modern Facilities</span>
            </h1>

            {/* Subheadline */}
            <p className="text-slate-400 text-[15px] leading-relaxed max-w-xl mb-8 animate-fade-up animation-delay-400">
              SS Solutions implements high-caliber maintenance, security, and IT systems integration. We secure, power, and connect enterprise infrastructure through certified engineering.
            </p>

            {/* Interactive Telemetry Module */}
            <div className="border border-slate-800/80 bg-slate-950/50 rounded-lg p-5 mb-8 backdrop-blur-md relative overflow-hidden animate-fade-up animation-delay-400">
              {/* Scanline overlay */}
              <div className="absolute inset-0 scanline opacity-20 pointer-events-none" />
              
              <div className="flex items-center justify-between border-b border-slate-900 pb-2 mb-3">
                <div className="flex items-center gap-2">
                  <Activity className="w-4 h-4 text-cyan-500 animate-pulse" />
                  <span className="text-xs font-mono font-semibold text-slate-300 tracking-wider uppercase">
                    {telemetry.title}
                  </span>
                </div>
                <span className="text-[9px] font-mono text-emerald-400 px-2 py-0.5 bg-emerald-500/10 rounded border border-emerald-500/20 animate-pulse">
                  SYSTEM READY
                </span>
              </div>

              <div className="grid grid-cols-3 gap-4 mb-3 text-[10px] font-mono">
                <div className="bg-slate-900/60 p-2.5 rounded border border-slate-800/40">
                  <div className="text-slate-500 mb-0.5">METRIC A</div>
                  <div className="text-slate-200 font-bold tracking-wide">{telemetry.metric1}</div>
                </div>
                <div className="bg-slate-900/60 p-2.5 rounded border border-slate-800/40">
                  <div className="text-slate-500 mb-0.5">METRIC B</div>
                  <div className="text-slate-200 font-bold tracking-wide">{telemetry.metric2}</div>
                </div>
                <div className="bg-slate-900/60 p-2.5 rounded border border-slate-800/40">
                  <div className="text-slate-500 mb-0.5">METRIC C</div>
                  <div className="text-slate-200 font-bold tracking-wide">{telemetry.metric3}</div>
                </div>
              </div>

              <p className="text-xs text-slate-400 leading-relaxed font-mono">
                {telemetry.details}
              </p>
            </div>

            {/* CTAs */}
            <div className="flex flex-wrap gap-4 items-center animate-fade-up animation-delay-600">
              <Button 
                variant="glow" 
                size="lg" 
                onClick={() => navigate("/consultation")}
                className="bg-cyan-500 hover:bg-cyan-600 text-slate-950 font-mono tracking-wider text-xs"
              >
                INITIALIZE DIAGNOSTIC QUOTE
                <ArrowRight className="ml-2 h-4 w-4" />
              </Button>
              <Button 
                variant="outline" 
                size="lg" 
                onClick={() => navigate("/services")}
                className="border-slate-800 bg-slate-950/40 hover:bg-slate-900 text-slate-300 hover:text-white font-mono tracking-wider text-xs"
              >
                EXPLORE MODULES
              </Button>
            </div>
          </div>

          {/* Right Column: 3D Scene HUD Canvas */}
          <div className="lg:col-span-6 w-full flex flex-col justify-center animate-fade-up animation-delay-400">
            {/* Hologram boundary brackets */}
            <div className="relative border border-slate-800 bg-slate-950/25 rounded-2xl p-4 backdrop-blur-sm overflow-hidden shadow-2xl">
              <div className="absolute top-2 left-4 text-[9px] font-mono text-slate-500 tracking-wider flex items-center gap-1.5">
                <Cpu className="w-3 h-3 text-cyan-400 animate-spin" />
                HUD RENDER ENGINE // LIVE FACILITY blueprint
              </div>
              <div className="absolute top-2 right-4 text-[9px] font-mono text-cyan-400 flex items-center gap-1">
                <span className="w-1.5 h-1.5 rounded-full bg-cyan-400 animate-pulse" />
                CAM ROT: ACTIVE
              </div>

              {/* 3D Canvas */}
              <div className="w-full relative mt-3">
                <Infrastructure3DCanvas 
                  selectedLayer={selectedLayer} 
                  onLayerSelect={setSelectedLayer} 
                  interactive={true} 
                />
              </div>

              {/* Console Layer Selector Toolbar */}
              <div className="mt-4 border-t border-slate-900 pt-4">
                <div className="text-[10px] font-mono text-slate-500 tracking-wider mb-2 flex items-center gap-1">
                  <Layers className="w-3 h-3" />
                  FILTER INFRASTRUCTURE LAYER SCHEMA:
                </div>
                <div className="grid grid-cols-5 gap-1.5">
                  <button
                    type="button"
                    onClick={() => setSelectedLayer("all")}
                    className={`py-2 rounded font-mono text-[9px] tracking-wider transition-all border ${
                      selectedLayer === "all"
                        ? "bg-cyan-500/20 text-cyan-400 border-cyan-500/50 glow-cyan"
                        : "bg-slate-900/50 text-slate-400 border-slate-850 hover:bg-slate-900 hover:text-white"
                    }`}
                  >
                    OVERVIEW
                  </button>
                  <button
                    type="button"
                    onClick={() => setSelectedLayer("electrical")}
                    className={`py-2 rounded font-mono text-[9px] tracking-wider transition-all border ${
                      selectedLayer === "electrical"
                        ? "bg-amber-500/20 text-amber-400 border-amber-500/50 glow-amber"
                        : "bg-slate-900/50 text-slate-400 border-slate-850 hover:bg-slate-900 hover:text-white"
                    }`}
                  >
                    POWER
                  </button>
                  <button
                    type="button"
                    onClick={() => setSelectedLayer("plumbing")}
                    className={`py-2 rounded font-mono text-[9px] tracking-wider transition-all border ${
                      selectedLayer === "plumbing"
                        ? "bg-blue-500/20 text-blue-400 border-blue-500/50 glow-cyan"
                        : "bg-slate-900/50 text-slate-400 border-slate-850 hover:bg-slate-900 hover:text-white"
                    }`}
                  >
                    HYDRAULIC
                  </button>
                  <button
                    type="button"
                    onClick={() => setSelectedLayer("security")}
                    className={`py-2 rounded font-mono text-[9px] tracking-wider transition-all border ${
                      selectedLayer === "security"
                        ? "bg-rose-500/20 text-rose-400 border-rose-500/50 glow-rose"
                        : "bg-slate-900/50 text-slate-400 border-slate-850 hover:bg-slate-900 hover:text-white"
                    }`}
                  >
                    SECURITY
                  </button>
                  <button
                    type="button"
                    onClick={() => setSelectedLayer("it")}
                    className={`py-2 rounded font-mono text-[9px] tracking-wider transition-all border ${
                      selectedLayer === "it"
                        ? "bg-cyan-500/20 text-cyan-400 border-cyan-500/50 glow-cyan"
                        : "bg-slate-900/50 text-slate-400 border-slate-850 hover:bg-slate-900 hover:text-white"
                    }`}
                  >
                    NETWORK
                  </button>
                </div>
              </div>

            </div>
          </div>

        </div>
      </div>
    </section>
  );
};
