import { useState } from "react";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { Helmet } from "react-helmet-async";
import { 
  Building2, 
  MapPin, 
  Calendar, 
  CheckCircle2, 
  RotateCw, 
  ArrowRight 
} from "lucide-react";
import { useNavigate } from "react-router-dom";

const projects = [
  {
    id: 1,
    title: "State Power Grid Upgradation",
    client: "Govt. Energy Board",
    location: "Maharashtra",
    duration: "18 Months",
    status: "Completed",
    sector: "ELECTRICAL",
    filters: ["electrical", "government"],
    scope: "Comprehensive modernization of legacy substations to handle increased capacity and integrate renewable sources.",
    image: "https://images.unsplash.com/photo-1509395062183-67c5ad6faff9?auto=format&fit=crop&w=600&h=450&q=80"
  },
  {
    id: 2,
    title: "Tech Hub Campus Infrastructure",
    client: "Global Tech Corp",
    location: "Bangalore",
    duration: "24 Months",
    status: "Ongoing",
    sector: "IT / FM",
    filters: ["it-sector", "facility-management"],
    scope: "End-to-end facility management and structured cabling for a 500,000 sq ft IT SEZ ensuring zero downtime.",
    image: "https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?auto=format&fit=crop&w=600&h=450&q=80"
  },
  {
    id: 3,
    title: "Automotive Assembly Plant",
    client: "Apex Motors",
    location: "Pune",
    duration: "12 Months",
    status: "Completed",
    sector: "INDUSTRIAL",
    filters: ["industrial", "electrical"],
    scope: "Installation of heavy-duty industrial electrical panels and automated assembly line control systems.",
    image: "https://images.unsplash.com/photo-1581091226825-a6a2a5aee158?auto=format&fit=crop&w=600&h=450&q=80"
  },
  {
    id: 4,
    title: "Metropolitan Water Treatment System",
    client: "Municipal Corporation",
    location: "Delhi NCR",
    duration: "36 Months",
    status: "Completed",
    sector: "GOVERNMENT",
    filters: ["government", "industrial"],
    scope: "Overhaul of primary filtration systems, hydraulic valves, and automated flow monitoring panels.",
    image: "https://images.unsplash.com/photo-1581093588401-fbb62a02f120?auto=format&fit=crop&w=600&h=450&q=80"
  },
  {
    id: 5,
    title: "Corporate Tower Security Integration",
    client: "Visuark Properties",
    location: "Hyderabad",
    duration: "15 Months",
    status: "Ongoing",
    sector: "IT / FM",
    filters: ["it-sector", "facility-management"],
    scope: "Deploying high-speed fiber backbone, smart access controls, and IP camera grids for a 20-story corporate building.",
    image: "https://images.unsplash.com/photo-1563986768609-322da13575f3?auto=format&fit=crop&w=600&h=450&q=80"
  },
  {
    id: 6,
    title: "Smart City Traffic Surveillance",
    client: "Smart City Council",
    location: "Ahmedabad",
    duration: "18 Months",
    status: "Completed",
    sector: "GOVERNMENT",
    filters: ["government", "it-sector"],
    scope: "Implementation of central monitoring console, fiber optic connections, and traffic intersection sensor array.",
    image: "https://images.unsplash.com/photo-1497366811353-6870744d04b2?auto=format&fit=crop&w=600&h=450&q=80"
  }
];

export const Projects = () => {
  const navigate = useNavigate();
  const [filter, setFilter] = useState<string>("all");

  const filteredProjects = filter === "all"
    ? projects
    : projects.filter(p => p.filters.includes(filter));

  const tabs = [
    { id: "all", label: "All Projects" },
    { id: "electrical", label: "Electrical" },
    { id: "government", label: "Government" },
    { id: "it-sector", label: "IT Sector" },
    { id: "facility-management", label: "Facility Management" },
    { id: "industrial", label: "Industrial" }
  ];

  return (
    <>
      <Helmet>
        <title>Projects Log & Case Studies | SS Solutions</title>
        <meta
          name="description"
          content="Browse SS Solutions' log of completed and ongoing infrastructure projects, tenders, and private facility maintenance contracts."
        />
      </Helmet>

      <div className="min-h-screen bg-[#f7f9fb] text-slate-900">
        <Navbar />

        <main className="pt-28 pb-20">
          <div className="container mx-auto px-4 max-w-7xl">
            
            {/* Header section */}
            <div className="text-center mb-10 pt-6">
              <h1 className="font-display text-4xl md:text-5xl font-bold mb-2 text-slate-900">
                Our Projects
              </h1>
              <p className="text-slate-500 text-sm md:text-base mb-4 font-medium">
                Delivering Excellence Across India
              </p>
              <div className="w-12 h-1 bg-[#416088] mx-auto rounded-full" />
            </div>

            {/* Filter Hub */}
            <div className="flex flex-wrap justify-center gap-3 mb-8">
              {tabs.map((tab) => (
                <button
                  key={tab.id}
                  onClick={() => setFilter(tab.id)}
                  className={`px-5 py-2 rounded-full text-xs font-sans font-semibold tracking-wide border transition-all duration-250 ${
                    filter === tab.id
                      ? "bg-[#010e23] text-white border-[#010e23] shadow-sm"
                      : "bg-transparent text-slate-600 border-slate-200 hover:text-slate-900 hover:bg-slate-50"
                  }`}
                >
                  {tab.label}
                </button>
              ))}
            </div>

            <div className="border-b border-slate-150 w-full mb-12" />

            {/* Projects Grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8">
              {filteredProjects.map((project) => (
                <div
                  key={project.id}
                  className="bg-white border border-slate-150 rounded-2xl hover:shadow-md transition-all duration-300 flex flex-col overflow-hidden h-full"
                >
                  {/* Card Header (Image & Badge) */}
                  <div className="w-full h-52 relative overflow-hidden">
                    <img
                      src={project.image}
                      alt={project.title}
                      className="w-full h-full object-cover"
                    />
                    
                    {/* Status Badge */}
                    <div className="absolute top-4 right-4">
                      {project.status === "Completed" ? (
                        <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-[10px] font-bold bg-emerald-50 text-emerald-700 border border-emerald-200 shadow-sm">
                          <CheckCircle2 className="w-3 h-3 text-emerald-600" />
                          <span>Completed</span>
                        </div>
                      ) : (
                        <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-[10px] font-bold bg-blue-50 text-blue-700 border border-blue-200 shadow-sm">
                          <RotateCw className="w-3 h-3 text-blue-600 animate-spin" />
                          <span>Ongoing</span>
                        </div>
                      )}
                    </div>
                  </div>

                  {/* Card Body */}
                  <div className="p-6 flex-grow flex flex-col justify-between">
                    <div>
                      <h3 className="font-display text-lg md:text-xl font-bold text-slate-900 mb-3 leading-snug">
                        {project.title}
                      </h3>
                      <p className="text-slate-500 text-xs md:text-sm leading-relaxed mb-6 font-normal">
                        {project.scope}
                      </p>

                      {/* Metadata list */}
                      <div className="space-y-3 mb-6">
                        <div className="flex items-center gap-2.5 text-xs text-slate-500">
                          <Building2 className="w-4 h-4 text-slate-400 flex-shrink-0" />
                          <span>
                            Client: <strong className="text-slate-800 font-semibold">{project.client}</strong>
                          </span>
                        </div>
                        <div className="flex items-center gap-2.5 text-xs text-slate-500">
                          <MapPin className="w-4 h-4 text-slate-400 flex-shrink-0" />
                          <span>
                            Location: <strong className="text-slate-800 font-semibold">{project.location}</strong>
                          </span>
                        </div>
                        <div className="flex items-center gap-2.5 text-xs text-slate-500">
                          <Calendar className="w-4 h-4 text-slate-400 flex-shrink-0" />
                          <span>
                            Duration: <strong className="text-slate-800 font-semibold">{project.duration}</strong>
                          </span>
                        </div>
                      </div>
                    </div>

                    {/* Card Footer */}
                    <div className="border-t border-slate-100 pt-4 mt-2 flex items-center justify-between">
                      <span className="text-[10px] font-sans font-bold tracking-wider text-slate-400">
                        {project.sector}
                      </span>
                      <button
                        onClick={() => navigate("/contact")}
                        className="text-xs font-bold text-[#010e23] hover:text-blue-600 transition-colors flex items-center gap-1.5"
                      >
                        <span>View Details</span>
                        <ArrowRight className="w-3.5 h-3.5" />
                      </button>
                    </div>

                  </div>
                </div>
              ))}
            </div>

          </div>
        </main>

        <Footer />
      </div>
    </>
  );
};

export default Projects;
