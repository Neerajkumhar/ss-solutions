import { useState } from "react";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { Helmet } from "react-helmet-async";
import { 
  Building2, 
  Database, 
  Warehouse, 
  Terminal, 
  Activity, 
  Sliders, 
  Cpu, 
  Layers,
  ArrowRight,
  ShieldCheck
} from "lucide-react";
import { Infrastructure3DCanvas } from "@/components/Infrastructure3DCanvas";
import { Button } from "@/components/ui/button";
import { useNavigate } from "react-router-dom";

export const Simulator = () => {
  const navigate = useNavigate();
  const [facilityType, setFacilityType] = useState<"tower" | "datacenter" | "warehouse">("tower");
  const [selectedLayer, setSelectedLayer] = useState<string>("all");
  const [terminalFeed, setTerminalFeed] = useState<string[]>([
    "INITIALIZING SIMULATION ENVIRONMENT...",
    "GEOMETRY BUFFER INDEX: NOMINAL // TOWER MODEL SELECTED",
    "SYS LOG OVERVIEW CHANNEL: SYNCED",
    "AUTO-CAMERA FLIGHT SCAN: READY"
  ]);

  const changeFacility = (type: "tower" | "datacenter" | "warehouse") => {
    setFacilityType(type);
    const logs = [
      `LOADING GEOMETRY MODULE: ${type.toUpperCase()}...`,
      `GEOMETRY RENDER COMPILING...`,
      `SYNCHRONIZING UTILITY SCHEMAS FOR ${type.toUpperCase()}...`,
      `TELEMETRY FEED CONNECTED // UPTIME NOMINAL`
    ];
    setTerminalFeed(logs);
  };

  const changeLayer = (layer: string) => {
    setSelectedLayer(layer);
    setTerminalFeed((prev) => [
      `FILTER CHANNEL REGISTERED: ${layer.toUpperCase()}`,
      `HIGHLIGHTING CONNECTIONS & NODES FOR ${layer.toUpperCase()}...`,
      ...prev.slice(0, 2)
    ]);
  };

  const facilityDetails = {
    tower: {
      name: "Corporate Skyscraper Hub",
      location: "Zone A Core Complex",
      desc: "5-Story office skyscraper wireframe. Renders elevator conduits, main building core frames, HVAC piping, security dome cameras, and rooftop satellite networks.",
      specs: ["Levels: 5 Slabs", "Volume Capacity: 24,000 m³", "Primary Riser: Central Core", "Rooftop Helipad: Sys Synced"]
    },
    datacenter: {
      name: "Hyperscale Server Facility",
      location: "Zone C Data Node",
      desc: "Hyperscale double-level data center. Inspect cold-aisle server racks rows, high-voltage PDU distribution lines, battery backup UPS modules, and chilled liquid descaling lines.",
      specs: ["Server Racks: 24 Bays", "Chilled Pipe Delta: 1.2°C", "Network Feed: 10 Gbps FOC", "Dual UPS Redundancy: 100%"]
    },
    warehouse: {
      name: "Smart Industrial Warehouse",
      location: "Zone B Logistics Hangar",
      desc: "Low-profile industrial hangar warehouse. Renders wide gable roof trusses, overhead sprinkler plumbing grid, heavy machinery bus drops, and loading dock gate surveillance.",
      specs: ["Docking Gates: 4 Bays", "Overhead Sprinklers: 32 Grid", "Machinery Load: 84.5 kW", "Structural Truss: Steel Gable"]
    }
  };

  return (
    <>
      <Helmet>
        <title>3D Facility Sandbox Simulator | SS Solutions</title>
        <meta
          name="description"
          content="Interact with the SS Solutions 3D Sandbox Facility Simulator. Toggle corporate towers, warehouses, or data center models, and filter utility layers."
        />
      </Helmet>

      <div className="min-h-screen bg-background">
        <Navbar />

        <main className="pt-28 pb-20">
          <div className="container mx-auto px-4 max-w-7xl">
            
            {/* Header section */}
            <div className="border-b border-slate-900 pb-10 mb-10">
              <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded border border-cyan-500/20 bg-cyan-950/30 backdrop-blur-md mb-6">
                <Sliders className="w-3.5 h-3.5 text-cyan-400 animate-pulse" />
                <span className="text-[10px] font-mono text-cyan-300 tracking-wider">
                  3D ENGINE SANDBOX // RENDER VERIFICATION
                </span>
              </div>
              <h1 className="font-display text-4xl md:text-5xl lg:text-6xl font-bold mb-4 text-white leading-tight">
                3D Facility <span className="text-gradient">Sandbox</span>
              </h1>
              <p className="text-slate-400 text-sm md:text-base max-w-3xl leading-relaxed">
                Load different architectural facility templates, rotate the camera, zoom in on components, and isolate utility layers in our fully interactive wireframe renderer.
              </p>
            </div>

            {/* Sandbox Split Console */}
            <div className="grid lg:grid-cols-12 gap-8 items-start">
              
              {/* Left Column: Sandbox Canvas Control HUD */}
              <div className="lg:col-span-8 flex flex-col gap-4">
                <div className="relative border border-slate-800 bg-slate-950/30 rounded-2xl p-4 backdrop-blur-sm overflow-hidden shadow-2xl">
                  
                  {/* Top Canvas Bar */}
                  <div className="flex justify-between items-center border-b border-slate-900 pb-3 mb-3">
                    <div className="flex items-center gap-2 text-[9px] font-mono text-slate-500">
                      <Cpu className="w-3.5 h-3.5 text-cyan-400 animate-spin" />
                      SYSTEM DESIGN LAB // MODEL: {facilityType.toUpperCase()}
                    </div>
                    <div className="text-[9px] font-mono text-cyan-400 flex items-center gap-1.5">
                      <span className="w-2 h-2 rounded-full bg-cyan-400 animate-ping" />
                      LIVE FEED
                    </div>
                  </div>

                  {/* 3D Canvas component */}
                  <div className="w-full relative min-h-[350px] md:min-h-[480px]">
                    <Infrastructure3DCanvas 
                      facilityType={facilityType}
                      selectedLayer={selectedLayer}
                      onLayerSelect={changeLayer}
                      interactive={true}
                    />
                  </div>

                  {/* Layer Filtering Matrix under canvas */}
                  <div className="mt-4 border-t border-slate-900 pt-4">
                    <div className="text-[10px] font-mono text-slate-500 tracking-wider mb-2 flex items-center gap-1">
                      <Layers className="w-3 h-3 text-cyan-500" />
                      ISOLATE INFRASTRUCTURE UTILITY DIAGRAM:
                    </div>
                    <div className="grid grid-cols-5 gap-2">
                      {[
                        { id: "all", label: "OVERVIEW" },
                        { id: "electrical", label: "ELECTRICAL" },
                        { id: "plumbing", label: "HYDRAULIC" },
                        { id: "security", label: "SECURITY" },
                        { id: "it", label: "NETWORK" }
                      ].map((lay) => (
                        <button
                          key={lay.id}
                          onClick={() => changeLayer(lay.id)}
                          className={`py-2 rounded font-mono text-[9px] tracking-wider transition-all border ${
                            selectedLayer === lay.id
                              ? "bg-cyan-500/20 text-cyan-300 border-cyan-500/50 glow-cyan"
                              : "bg-slate-900/50 text-slate-400 border-slate-850 hover:bg-slate-900 hover:text-white"
                          }`}
                        >
                          {lay.label}
                        </button>
                      ))}
                    </div>
                  </div>

                </div>
              </div>

              {/* Right Column: Control Console Options */}
              <div className="lg:col-span-4 flex flex-col gap-6">
                
                {/* 1. Template Select */}
                <div className="hud-box bg-slate-950/80 border border-slate-800 p-6 rounded-xl">
                  <h3 className="font-display text-sm font-bold text-white mb-4 uppercase tracking-wider font-semibold">
                    1. LOAD FACILITY BLUEPRINT
                  </h3>
                  <div className="flex flex-col gap-2">
                    
                    {/* Tower template */}
                    <button
                      type="button"
                      onClick={() => changeFacility("tower")}
                      className={`flex items-center gap-4 p-3 rounded-lg border text-left transition-all ${
                        facilityType === "tower"
                          ? "border-cyan-500 bg-cyan-500/5 text-white"
                          : "border-slate-900 bg-slate-900/40 text-slate-400 hover:bg-slate-900/80 hover:text-slate-200"
                      }`}
                    >
                      <Building2 className={`w-5 h-5 ${facilityType === "tower" ? "text-cyan-400" : "text-slate-500"}`} />
                      <div className="flex flex-col">
                        <span className="text-xs font-mono font-bold">SKYSCRAPER BLUEPRINT</span>
                        <span className="text-[9px] text-slate-500">Corporate Multi-Story Riser</span>
                      </div>
                    </button>

                    {/* Data center template */}
                    <button
                      type="button"
                      onClick={() => changeFacility("datacenter")}
                      className={`flex items-center gap-4 p-3 rounded-lg border text-left transition-all ${
                        facilityType === "datacenter"
                          ? "border-cyan-500 bg-cyan-500/5 text-white"
                          : "border-slate-900 bg-slate-900/40 text-slate-400 hover:bg-slate-900/80 hover:text-slate-200"
                      }`}
                    >
                      <Database className={`w-5 h-5 ${facilityType === "datacenter" ? "text-cyan-400" : "text-slate-500"}`} />
                      <div className="flex flex-col">
                        <span className="text-xs font-mono font-bold">HYPERSCALE DATA HUB</span>
                        <span className="text-[9px] text-slate-500">Liquid Cooled Server Rows</span>
                      </div>
                    </button>

                    {/* Warehouse template */}
                    <button
                      type="button"
                      onClick={() => changeFacility("warehouse")}
                      className={`flex items-center gap-4 p-3 rounded-lg border text-left transition-all ${
                        facilityType === "warehouse"
                          ? "border-cyan-500 bg-cyan-500/5 text-white"
                          : "border-slate-900 bg-slate-900/40 text-slate-400 hover:bg-slate-900/80 hover:text-slate-200"
                      }`}
                    >
                      <Warehouse className={`w-5 h-5 ${facilityType === "warehouse" ? "text-cyan-400" : "text-slate-500"}`} />
                      <div className="flex flex-col">
                        <span className="text-xs font-mono font-bold">INDUSTRIAL WAREHOUSE</span>
                        <span className="text-[9px] text-slate-500">Wide Span Hangar Trusses</span>
                      </div>
                    </button>

                  </div>
                </div>

                {/* 2. Facility Diagnostics Card */}
                <div className="hud-box bg-slate-950/80 border border-slate-800 p-6 rounded-xl">
                  <h3 className="font-display text-sm font-bold text-white mb-2 uppercase tracking-wider font-semibold">
                    2. FACILITY PROFILE
                  </h3>
                  <div className="text-slate-350 font-mono text-[10px] mb-3 text-cyan-400">
                    NAME: {facilityDetails[facilityType].name} // LOC: {facilityDetails[facilityType].location}
                  </div>
                  <p className="text-slate-450 text-xs leading-relaxed mb-4">
                    {facilityDetails[facilityType].desc}
                  </p>

                  <div className="border-t border-slate-900 pt-4 mb-4">
                    <div className="text-[9px] font-mono text-slate-500 mb-2 uppercase">SPECIFICATIONS PROFILE:</div>
                    <div className="space-y-1.5 text-[10px] font-mono text-slate-350">
                      {facilityDetails[facilityType].specs.map((spec) => (
                        <div key={spec} className="flex items-center gap-2">
                          <ShieldCheck className="w-3.5 h-3.5 text-cyan-400" />
                          <span>{spec}</span>
                        </div>
                      ))}
                    </div>
                  </div>

                  <Button
                    variant="glow"
                    onClick={() => navigate("/consultation")}
                    className="w-full bg-cyan-500 hover:bg-cyan-600 text-slate-950 font-mono text-xs tracking-wider mt-2"
                  >
                    REQUEST FULL DEPLOYMENT
                    <ArrowRight className="w-3.5 h-3.5 ml-1.5" />
                  </Button>
                </div>

                {/* 3. Terminal Log Output */}
                <div className="hud-box bg-slate-950/80 border border-slate-800 p-4 rounded-xl font-mono text-[9px] min-h-[140px] flex flex-col justify-between">
                  <div>
                    <div className="text-slate-500 border-b border-slate-900 pb-2 mb-2 flex justify-between">
                      <span>SANDBOX CONSOLE LOGGER</span>
                      <span className="text-cyan-500 animate-pulse">● FEED ONLINE</span>
                    </div>
                    <div className="space-y-1.5">
                      {terminalFeed.map((feed, idx) => (
                        <div key={idx} className="text-slate-350 truncate">
                          &gt; {feed}
                        </div>
                      ))}
                    </div>
                  </div>
                  <div className="text-[8px] text-slate-600 mt-2 border-t border-slate-900 pt-2">
                    BUFFER CHANNELS NOMINAL // READY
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

export default Simulator;
