import { useState } from "react";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { Helmet } from "react-helmet-async";
import { 
  Briefcase, 
  Building2, 
  Landmark, 
  Factory, 
  ShieldCheck, 
  ChevronRight, 
  Activity, 
  ExternalLink 
} from "lucide-react";
import { Interactive3DCard } from "@/components/ui/Interactive3DCard";
import { Button } from "@/components/ui/button";
import { useNavigate } from "react-router-dom";

const projects = [
  {
    id: 1,
    title: "Govt Infrastructure Electrification",
    client: "Government Authority (PWD Division)",
    type: "tender",
    scope: "Installed 11KV substations, cabling, and panel setups for local civic offices.",
    stats: "Uptime: 99.98% // Code Compliance: Certified",
    image: "https://images.unsplash.com/photo-1621905251189-08b45d6a269e?auto=format&fit=crop&w=600&h=450&q=80",
    sector: "Government"
  },
  {
    id: 2,
    title: "IT Hub Structured Cabling & CCTV Grid",
    client: "Visuark Tech Hub Center",
    type: "private",
    scope: "Structured fiber backbone splicing, server room cable trays, and 64 IP cameras.",
    stats: "Throughput: 10 Gbps // Coverage: 100%",
    image: "https://images.unsplash.com/photo-1558494949-ef010cbdcc31?auto=format&fit=crop&w=600&h=450&q=80",
    sector: "Corporate"
  },
  {
    id: 3,
    title: "Industrial Plant Hydraulic Pipes Overhaul",
    client: "Metals & Castings Factory Ltd",
    type: "tender",
    scope: "Descaling industrial pipelines, valve pressure balancing, and wastewater systems.",
    stats: "Pressure: 6 Bar Stable // Volume: 15K L/h",
    image: "https://images.unsplash.com/photo-1504307651254-35680f356dfd?auto=format&fit=crop&w=600&h=450&q=80",
    sector: "Industrial"
  },
  {
    id: 4,
    title: "Corporate Tower Perimeter Security",
    client: "Signature Plaza Facilities",
    type: "private",
    scope: "Thermal cameras, laser perimeter barriers, gate consoles, and guard dispatches.",
    stats: "Barrier Response: <1s // Security Level: MAX",
    image: "https://images.unsplash.com/photo-1557597774-9d273605dfa9?auto=format&fit=crop&w=600&h=450&q=80",
    sector: "Commercial"
  },
  {
    id: 5,
    title: "Cleanroom Facility Management",
    client: "Bioscience Lab Labs",
    type: "private",
    scope: "Class 10 air particle sanitization sweeps, specialized descaling, and waste disposal.",
    stats: "Air AQI: 14 nominal // Disposals: Compliant",
    image: "https://images.unsplash.com/photo-1581578731548-c64695cc6952?auto=format&fit=crop&w=600&h=450&q=80",
    sector: "Industrial"
  },
  {
    id: 6,
    title: "Residential Society Piping & Power Setup",
    client: "Emerald Heights Residences",
    type: "private",
    scope: "Plumbing maintenance contracts, distribution panel diagnostics, and carpentry.",
    stats: "Contracts: Active // Residents Served: 500+",
    image: "https://images.unsplash.com/photo-1497366216548-37526070297c?auto=format&fit=crop&w=600&h=450&q=80",
    sector: "Residential"
  }
];

export const Projects = () => {
  const navigate = useNavigate();
  const [filter, setFilter] = useState<string>("all");
  const [selectedProject, setSelectedProject] = useState<typeof projects[0] | null>(projects[0]);

  const filteredProjects = filter === "all"
    ? projects
    : projects.filter(p => p.type === filter || p.sector.toLowerCase() === filter);

  return (
    <>
      <Helmet>
        <title>Projects Log & Case Studies | SS Solutions</title>
        <meta
          name="description"
          content="Browse SS Solutions' log of completed and ongoing infrastructure projects, tenders, and private facility maintenance contracts."
        />
      </Helmet>

      <div className="min-h-screen bg-background">
        <Navbar />

        <main className="pt-28 pb-20">
          <div className="container mx-auto px-4 max-w-7xl">
            
            {/* Header section */}
            <div className="border-b border-slate-900 pb-10 mb-12">
              <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded border border-cyan-500/20 bg-cyan-950/30 backdrop-blur-md mb-6">
                <Briefcase className="w-3.5 h-3.5 text-cyan-400" />
                <span className="text-[10px] font-mono text-cyan-300 tracking-wider">
                  PROJECTS JOURNAL // HISTORY LOG
                </span>
              </div>
              <h1 className="font-display text-4xl md:text-5xl lg:text-6xl font-bold mb-4 text-white leading-tight">
                Case Studies & <span className="text-gradient">Projects Log</span>
              </h1>
              <p className="text-slate-400 text-sm md:text-base max-w-3xl leading-relaxed">
                Review our registry of government tenders, private contracts, and commercial operations completed under safe compliance protocols.
              </p>
            </div>

            {/* Filter Hub */}
            <div className="flex flex-wrap gap-2 mb-10 bg-slate-950/50 border border-slate-850 p-2 rounded-lg backdrop-blur-md max-w-3xl">
              {[
                { id: "all", label: "ALL TRANSACTIONS" },
                { id: "tender", label: "PUBLIC TENDERS" },
                { id: "private", label: "PRIVATE CONTRACTS" },
                { id: "industrial", label: "INDUSTRIAL" },
                { id: "commercial", label: "COMMERCIAL" }
              ].map((tab) => (
                <button
                  key={tab.id}
                  onClick={() => setFilter(tab.id)}
                  className={`px-4 py-2 rounded text-xs font-mono tracking-wider transition-all ${
                    filter === tab.id
                      ? "bg-cyan-500/20 text-cyan-300 border border-cyan-500/40"
                      : "bg-transparent text-slate-500 hover:text-slate-300"
                  }`}
                >
                  {tab.label}
                </button>
              ))}
            </div>

            {/* Main Interactive Layout split */}
            <div className="grid lg:grid-cols-12 gap-8 items-start">
              
              {/* Left Column: Grid list of projects */}
              <div className="lg:col-span-8 grid md:grid-cols-2 gap-6">
                {filteredProjects.map((project) => (
                  <Interactive3DCard key={project.id}>
                    <div 
                      onClick={() => setSelectedProject(project)}
                      className={`cursor-pointer border p-5 rounded-xl h-full flex flex-col justify-between transition-all duration-300 relative overflow-hidden ${
                        selectedProject?.id === project.id
                          ? "border-cyan-500 bg-slate-900/50 shadow-[0_10px_20px_rgba(6,182,212,0.15)]"
                          : "border-slate-900 bg-slate-950/30 hover:border-slate-700 hover:bg-slate-900/20"
                      }`}
                    >
                      <div>
                        {/* Image preview */}
                        <div className="w-full h-32 rounded-lg overflow-hidden mb-4 border border-slate-850/40 relative">
                          <img 
                            src={project.image} 
                            alt={project.title} 
                            className="w-full h-full object-cover"
                          />
                          <span className={`absolute top-2 right-2 text-[9px] font-mono font-bold px-2 py-0.5 rounded border ${
                            project.type === "tender"
                              ? "bg-amber-500/20 text-amber-400 border-amber-500/30"
                              : "bg-cyan-500/20 text-cyan-400 border-cyan-500/30"
                          }`}>
                            {project.type.toUpperCase()}
                          </span>
                        </div>

                        <h3 className="font-display text-lg font-bold text-white mb-2 leading-snug">
                          {project.title}
                        </h3>
                        <p className="text-[10px] font-mono text-slate-500 mb-3">{project.client}</p>
                        <p className="text-slate-400 text-xs leading-relaxed mb-4 line-clamp-2">
                          {project.scope}
                        </p>
                      </div>

                      <div className="text-[9px] font-mono text-slate-500 border-t border-slate-900 pt-3 flex justify-between items-center">
                        <span className="text-slate-500">{project.sector.toUpperCase()} DIVISION</span>
                        <span className="text-cyan-400 font-semibold flex items-center gap-1">
                          INSPECT LOG <ChevronRight className="w-3 h-3" />
                        </span>
                      </div>
                    </div>
                  </Interactive3DCard>
                ))}
              </div>

              {/* Right Column: High-fidelity terminal details viewer */}
              <div className="lg:col-span-4 sticky top-28">
                {selectedProject ? (
                  <div className="hud-box bg-slate-950/80 border border-slate-800 p-6 rounded-xl relative overflow-hidden">
                    <div className="absolute inset-0 scanline opacity-[0.05] pointer-events-none" />
                    
                    <div className="flex items-center justify-between border-b border-slate-900 pb-3 mb-4">
                      <div className="flex items-center gap-2">
                        <Activity className="w-4 h-4 text-cyan-400 animate-pulse" />
                        <span className="text-xs font-mono font-semibold text-slate-300 tracking-wider">
                          METRICS MONITOR
                        </span>
                      </div>
                      <span className="text-[9px] font-mono text-slate-500 uppercase">LOG // {selectedProject.id}</span>
                    </div>

                    <div className="w-full h-40 rounded-lg overflow-hidden mb-6 border border-slate-800">
                      <img 
                        src={selectedProject.image} 
                        alt={selectedProject.title} 
                        className="w-full h-full object-cover"
                      />
                    </div>

                    <h3 className="font-display text-xl font-bold text-white mb-2 leading-snug">
                      {selectedProject.title}
                    </h3>
                    
                    <div className="space-y-4 font-mono text-xs border-t border-slate-900 pt-4 mt-4">
                      <div>
                        <div className="text-slate-500 mb-0.5">CLIENT ENTITY:</div>
                        <div className="text-slate-200 font-semibold">{selectedProject.client}</div>
                      </div>
                      <div>
                        <div className="text-slate-500 mb-0.5">CONTRACT CLASSIFICATION:</div>
                        <div className="text-slate-200 font-semibold uppercase">{selectedProject.type} TENDER SPEC</div>
                      </div>
                      <div>
                        <div className="text-slate-500 mb-0.5">OPERATIONAL METRICS:</div>
                        <div className="text-cyan-300 font-semibold">{selectedProject.stats}</div>
                      </div>
                      <div>
                        <div className="text-slate-500 mb-0.5">LOGGED ASSIGNMENT SCOPE:</div>
                        <p className="text-slate-400 leading-relaxed font-sans text-xs">
                          {selectedProject.scope}
                        </p>
                      </div>
                    </div>

                    <div className="mt-8 border-t border-slate-900 pt-5 flex gap-3">
                      <Button
                        variant="glow"
                        onClick={() => navigate("/consultation")}
                        className="flex-1 bg-cyan-500 hover:bg-cyan-600 text-slate-950 font-mono text-xs tracking-wider"
                      >
                        REQUEST SIMILAR DISPATCH
                      </Button>
                    </div>

                  </div>
                ) : (
                  <div className="hud-box bg-slate-950/20 border border-slate-900/60 p-10 rounded-xl text-center text-slate-500 font-mono text-xs">
                    SELECT A CONTRACT LOG TO INSPECT DIAGNOSTICS.
                  </div>
                )}
              </div>

            </div>

          </div>
        </main>

        <Footer />
      </div>
    </>
  );
};

export default Projects;
