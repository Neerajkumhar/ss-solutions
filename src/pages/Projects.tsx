import { useState } from "react";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { Helmet } from "react-helmet-async";
import { 
  Briefcase, 
  ChevronRight, 
  Activity 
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
    stats: "Uptime: 99.98% / Code Compliance: Certified",
    image: "https://images.unsplash.com/photo-1621905251189-08b45d6a269e?auto=format&fit=crop&w=600&h=450&q=80",
    sector: "Government"
  },
  {
    id: 2,
    title: "IT Hub Structured Cabling & CCTV Grid",
    client: "Visuark Tech Hub Center",
    type: "private",
    scope: "Structured fiber backbone splicing, server room cable trays, and 64 IP cameras.",
    stats: "Throughput: 10 Gbps / Coverage: 100%",
    image: "https://images.unsplash.com/photo-1558494949-ef010cbdcc31?auto=format&fit=crop&w=600&h=450&q=80",
    sector: "Corporate"
  },
  {
    id: 3,
    title: "Industrial Plant Hydraulic Pipes Overhaul",
    client: "Metals & Castings Factory Ltd",
    type: "tender",
    scope: "Descaling industrial pipelines, valve pressure balancing, and wastewater systems.",
    stats: "Pressure: 6 Bar Stable / Volume: 15K L/h",
    image: "https://images.unsplash.com/photo-1504307651254-35680f356dfd?auto=format&fit=crop&w=600&h=450&q=80",
    sector: "Industrial"
  },
  {
    id: 4,
    title: "Corporate Tower Perimeter Security",
    client: "Signature Plaza Facilities",
    type: "private",
    scope: "Thermal cameras, laser perimeter barriers, gate consoles, and guard dispatches.",
    stats: "Barrier Response: <1s / Security Level: High",
    image: "https://images.unsplash.com/photo-1557597774-9d273605dfa9?auto=format&fit=crop&w=600&h=450&q=80",
    sector: "Commercial"
  },
  {
    id: 5,
    title: "Cleanroom Facility Management",
    client: "Bioscience Lab Labs",
    type: "private",
    scope: "Class 10 air particle sanitization sweeps, specialized descaling, and waste disposal.",
    stats: "Air AQI: 14 nominal / Disposals: Compliant",
    image: "https://images.unsplash.com/photo-1581578731548-c64695cc6952?auto=format&fit=crop&w=600&h=450&q=80",
    sector: "Industrial"
  },
  {
    id: 6,
    title: "Residential Society Piping & Power Setup",
    client: "Emerald Heights Residences",
    type: "private",
    scope: "Plumbing maintenance contracts, distribution panel diagnostics, and carpentry.",
    stats: "Contracts: Active / Residents Served: 500+",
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

      <div className="min-h-screen bg-white text-slate-900">
        <Navbar />

        <main className="pt-28 pb-20">
          <div className="container mx-auto px-4 max-w-7xl">
            
            {/* Header section */}
            <div className="border-b border-slate-100 pb-10 mb-12">
              <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full border border-slate-200 bg-slate-50 mb-6">
                <Briefcase className="w-3.5 h-3.5 text-blue-600" />
                <span className="text-[10px] font-sans text-slate-600 font-bold uppercase tracking-wider">
                  Case Studies & Tenders
                </span>
              </div>
              <h1 className="font-display text-4xl md:text-5xl lg:text-6xl font-bold mb-4 text-slate-900 leading-tight">
                Case Studies & <span className="text-gradient">Projects Log</span>
              </h1>
              <p className="text-slate-500 text-sm md:text-base max-w-3xl leading-relaxed">
                Review our registry of government tenders, private contracts, and commercial operations completed under safe compliance protocols.
              </p>
            </div>

            {/* Filter Hub */}
            <div className="flex flex-wrap gap-2 mb-10 bg-slate-50 border border-slate-150 p-2 rounded-lg max-w-3xl">
              {[
                { id: "all", label: "All Projects" },
                { id: "tender", label: "Public Tenders" },
                { id: "private", label: "Private Contracts" },
                { id: "industrial", label: "Industrial" },
                { id: "commercial", label: "Commercial" }
              ].map((tab) => (
                <button
                  key={tab.id}
                  onClick={() => setFilter(tab.id)}
                  className={`px-4 py-2 rounded text-xs font-sans font-semibold tracking-wide transition-all ${
                    filter === tab.id
                      ? "bg-slate-900 text-white border border-slate-900"
                      : "bg-transparent text-slate-500 hover:text-slate-700"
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
                          ? "border-blue-500 bg-slate-50/50 shadow-sm"
                          : "border-slate-100 bg-white hover:border-slate-300 hover:shadow-md"
                      }`}
                    >
                      <div>
                        {/* Image preview */}
                        <div className="w-full h-32 rounded-lg overflow-hidden mb-4 border border-slate-100 relative">
                          <img 
                            src={project.image} 
                            alt={project.title} 
                            className="w-full h-full object-cover"
                          />
                          <span className={`absolute top-2 right-2 text-[9px] font-sans font-bold px-2 py-0.5 rounded border ${
                            project.type === "tender"
                              ? "bg-amber-50 text-amber-800 border-amber-200"
                              : "bg-blue-50 text-blue-800 border-blue-200"
                          }`}>
                            {project.type.toUpperCase()}
                          </span>
                        </div>

                        <h3 className="font-display text-lg font-bold text-slate-900 mb-2 leading-snug">
                          {project.title}
                        </h3>
                        <p className="text-[10px] font-sans text-slate-400 mb-3 font-semibold">{project.client}</p>
                        <p className="text-slate-500 text-xs leading-relaxed mb-4 line-clamp-2">
                          {project.scope}
                        </p>
                      </div>

                      <div className="text-[9px] font-sans font-semibold text-slate-400 border-t border-slate-100 pt-3 flex justify-between items-center">
                        <span className="text-slate-405">{project.sector.toUpperCase()} DIVISION</span>
                        <span className="text-blue-600 font-semibold flex items-center gap-1">
                          VIEW DETAILS <ChevronRight className="w-3.5 h-3.5" />
                        </span>
                      </div>
                    </div>
                  </Interactive3DCard>
                ))}
              </div>

              {/* Right Column: High-fidelity details viewer */}
              <div className="lg:col-span-4 sticky top-28">
                {selectedProject ? (
                  <div className="bg-white border border-slate-100 p-6 rounded-xl relative overflow-hidden shadow-sm">
                    
                    <div className="flex items-center justify-between border-b border-slate-100 pb-3 mb-4">
                      <div className="flex items-center gap-2">
                        <Activity className="w-4 h-4 text-blue-600" />
                        <span className="text-xs font-sans font-semibold text-slate-800 tracking-wide">
                          PROJECT OVERVIEW
                        </span>
                      </div>
                      <span className="text-[9px] font-sans font-bold text-slate-400 uppercase">Case #{selectedProject.id}</span>
                    </div>

                    <div className="w-full h-40 rounded-lg overflow-hidden mb-6 border border-slate-100">
                      <img 
                        src={selectedProject.image} 
                        alt={selectedProject.title} 
                        className="w-full h-full object-cover"
                      />
                    </div>

                    <h3 className="font-display text-xl font-bold text-slate-900 mb-2 leading-snug">
                      {selectedProject.title}
                    </h3>
                    
                    <div className="space-y-4 text-xs border-t border-slate-100 pt-4 mt-4 text-slate-700">
                      <div>
                        <div className="text-slate-405 font-sans font-semibold text-[9px] mb-0.5">CLIENT ENTITY:</div>
                        <div className="font-semibold text-slate-800">{selectedProject.client}</div>
                      </div>
                      <div>
                        <div className="text-slate-405 font-sans font-semibold text-[9px] mb-0.5">CONTRACT TYPE:</div>
                        <div className="font-semibold text-slate-800 uppercase">{selectedProject.type}</div>
                      </div>
                      <div>
                        <div className="text-slate-405 font-sans font-semibold text-[9px] mb-0.5">OPERATIONAL STATUS:</div>
                        <div className="text-blue-600 font-semibold">{selectedProject.stats}</div>
                      </div>
                      <div>
                        <div className="text-slate-450 font-sans font-semibold text-[9px] mb-0.5">ASSIGNMENT SCOPE:</div>
                        <p className="text-slate-500 leading-relaxed text-xs font-medium">
                          {selectedProject.scope}
                        </p>
                      </div>
                    </div>

                    <div className="mt-8 border-t border-slate-100 pt-5">
                      <Button
                        onClick={() => navigate("/consultation")}
                        className="w-full bg-blue-600 hover:bg-blue-700 text-white font-semibold text-xs tracking-wider h-11 rounded-lg"
                      >
                        REQUEST SIMILAR SERVICE
                      </Button>
                    </div>

                  </div>
                ) : (
                  <div className="bg-slate-50 border border-slate-100 p-10 rounded-xl text-center text-slate-400 font-sans text-xs">
                    Select a contract case study to inspect details.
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
