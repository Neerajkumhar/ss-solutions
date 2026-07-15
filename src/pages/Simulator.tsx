import { useState } from "react";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { Helmet } from "react-helmet-async";
import { 
  Building2, 
  Database, 
  Warehouse, 
  Sliders, 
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

  const changeFacility = (type: "tower" | "datacenter" | "warehouse") => {
    setFacilityType(type);
  };

  const changeLayer = (layer: string) => {
    setSelectedLayer(layer);
  };

  const facilityDetails = {
    tower: {
      name: "Corporate Skyscraper",
      location: "Zone A Core Complex",
      desc: "5-Story office skyscraper wireframe. Renders elevator shafts, columns, water pipes, CCTV setups, and rooftop satellite transponders.",
      specs: ["Levels: 5 Floor Slabs", "Volume Capacity: 24,000 m³", "Primary Riser: Central Core", "Rooftop Helipad: Included"]
    },
    datacenter: {
      name: "Hyperscale Data Center",
      location: "Zone C Data Node",
      desc: "Double-level data facility showing rows of server racks, dual PDU distribution lines, battery backup UPS cabinets, and chilled water loops.",
      specs: ["Server Racks: 24 Bays", "Chilled Water Delta: 1.2°C", "Network Feed: 10 Gbps FOC", "Dual UPS Redundancy: 100%"]
    },
    warehouse: {
      name: "Smart Industrial Warehouse",
      location: "Zone B Logistics Hangar",
      desc: "Low-profile industrial hangar warehouse with gable roof trusses, overhead sprinkler grid, power drops for machinery, and dock cameras.",
      specs: ["Docking Gates: 4 Bays", "Overhead Sprinklers: 32 Grid", "Machinery Load: 84.5 kW", "Structural Truss: Steel Gable"]
    }
  };

  return (
    <>
      <Helmet>
        <title>Interactive 3D Facility Model | SS Solutions</title>
        <meta
          name="description"
          content="Interact with the SS Solutions 3D Facility Model. Toggle corporate towers, warehouses, or data center models, and inspect utility overlays."
        />
      </Helmet>

      <div className="min-h-screen bg-white text-slate-900">
        <Navbar />

        <main className="pt-28 pb-20">
          <div className="container mx-auto px-4 max-w-7xl">
            
            {/* Header section */}
            <div className="border-b border-slate-100 pb-10 mb-10">
              <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full border border-slate-200 bg-slate-50 mb-6">
                <Sliders className="w-3.5 h-3.5 text-blue-600" />
                <span className="text-[10px] font-sans text-slate-600 font-bold uppercase tracking-wider">
                  Interactive Facility Planner
                </span>
              </div>
              <h1 className="font-display text-4xl md:text-5xl lg:text-6xl font-bold mb-4 text-slate-900 leading-tight">
                Interactive <span className="text-gradient">3D Facility Model</span>
              </h1>
              <p className="text-slate-500 text-sm md:text-base max-w-3xl leading-relaxed">
                Review different facility layouts, trace piping, inspect power runs, network routes, and security cameras overlays using our clean 3D graphic viewer.
              </p>
            </div>

            {/* Sandbox Split Console */}
            <div className="grid lg:grid-cols-12 gap-8 items-start">
              
              {/* Left Column: Sandbox Canvas Control HUD */}
              <div className="lg:col-span-8 flex flex-col gap-4">
                <div className="relative border border-slate-100 bg-slate-50/50 rounded-2xl p-6 shadow-sm overflow-hidden">
                  
                  {/* Top Canvas Bar */}
                  <div className="flex justify-between items-center border-b border-slate-200/80 pb-3 mb-3">
                    <div className="text-[9.5px] font-sans font-bold text-slate-500 uppercase tracking-wide">
                      Facility blueprints and utility overlays - {facilityDetails[facilityType].name}
                    </div>
                  </div>

                  {/* 3D Canvas component */}
                  <div className="w-full relative min-h-[350px] md:min-h-[480px]">
                    <Infrastructure3DCanvas 
                      facilityType={facilityType}
                      selectedLayer={selectedLayer}
                      onLayerSelect={changeLayer}
                      interactive={false}
                    />
                  </div>

                  {/* Layer Filtering Matrix under canvas */}
                  <div className="mt-6 border-t border-slate-200/80 pt-4">
                    <div className="text-[10px] font-sans font-bold text-slate-500 tracking-wider mb-2.5 flex items-center gap-2">
                      <Layers className="w-4 h-4 text-slate-500" />
                      SELECT UTILITY OVERLAY:
                    </div>
                    <div className="flex flex-wrap gap-2">
                      {[
                        { id: "all", label: "Show All" },
                        { id: "electrical", label: "Electrical Grid" },
                        { id: "plumbing", label: "Plumbing Lines" },
                        { id: "security", label: "Security Cameras" },
                        { id: "it", label: "IT Network" }
                      ].map((lay) => (
                        <button
                          key={lay.id}
                          onClick={() => changeLayer(lay.id)}
                          className={`px-3 py-1.5 rounded font-sans font-bold text-[9.5px] tracking-wide transition-all border ${
                            selectedLayer === lay.id
                              ? "bg-slate-900 text-white border-slate-900"
                              : "bg-white text-slate-500 border-slate-200 hover:bg-slate-50 hover:text-slate-800"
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
                <div className="bg-white border border-slate-100 p-6 rounded-xl shadow-sm">
                  <h3 className="font-display text-sm font-bold text-slate-900 mb-4 uppercase tracking-wider">
                    Select Facility Layout
                  </h3>
                  <div className="flex flex-col gap-2">
                    
                    {/* Tower template */}
                    <button
                      type="button"
                      onClick={() => changeFacility("tower")}
                      className={`flex items-center gap-4 p-3 rounded-lg border text-left transition-all ${
                        facilityType === "tower"
                          ? "border-blue-500 bg-blue-50/20 text-slate-950"
                          : "border-slate-100 bg-slate-50/50 text-slate-500 hover:bg-slate-50 hover:text-slate-700"
                      }`}
                    >
                      <Building2 className={`w-5 h-5 ${facilityType === "tower" ? "text-blue-600" : "text-slate-400"}`} />
                      <div className="flex flex-col">
                        <span className="text-xs font-sans font-bold">Office Building</span>
                        <span className="text-[9px] text-slate-450 font-medium">Multi-Story Skyscraper</span>
                      </div>
                    </button>

                    {/* Data center template */}
                    <button
                      type="button"
                      onClick={() => changeFacility("datacenter")}
                      className={`flex items-center gap-4 p-3 rounded-lg border text-left transition-all ${
                        facilityType === "datacenter"
                          ? "border-blue-500 bg-blue-50/20 text-slate-950"
                          : "border-slate-100 bg-slate-50/50 text-slate-500 hover:bg-slate-50 hover:text-slate-700"
                      }`}
                    >
                      <Database className={`w-5 h-5 ${facilityType === "datacenter" ? "text-blue-600" : "text-slate-400"}`} />
                      <div className="flex flex-col">
                        <span className="text-xs font-sans font-bold">Data Hub Center</span>
                        <span className="text-[9px] text-slate-450 font-medium">Liquid Cooled Server Rows</span>
                      </div>
                    </button>

                    {/* Warehouse template */}
                    <button
                      type="button"
                      onClick={() => changeFacility("warehouse")}
                      className={`flex items-center gap-4 p-3 rounded-lg border text-left transition-all ${
                        facilityType === "warehouse"
                          ? "border-blue-500 bg-blue-50/20 text-slate-950"
                          : "border-slate-100 bg-slate-50/50 text-slate-500 hover:bg-slate-50 hover:text-slate-700"
                      }`}
                    >
                      <Warehouse className={`w-5 h-5 ${facilityType === "warehouse" ? "text-blue-600" : "text-slate-400"}`} />
                      <div className="flex flex-col">
                        <span className="text-xs font-sans font-bold">Industrial Warehouse</span>
                        <span className="text-[9px] text-slate-450 font-medium">Steel Hangar Structure</span>
                      </div>
                    </button>

                  </div>
                </div>

                {/* 2. Facility Details Card */}
                <div className="bg-white border border-slate-100 p-6 rounded-xl shadow-sm">
                  <h3 className="font-display text-sm font-bold text-slate-900 mb-2 uppercase tracking-wider">
                    Facility Specifications
                  </h3>
                  <div className="text-slate-450 font-sans font-semibold text-[9.5px] mb-3">
                    Location: {facilityDetails[facilityType].location}
                  </div>
                  <p className="text-slate-500 text-xs leading-relaxed mb-4">
                    {facilityDetails[facilityType].desc}
                  </p>

                  <div className="border-t border-slate-100 pt-4 mb-4">
                    <div className="text-[9.5px] font-sans font-bold text-slate-450 mb-2 uppercase tracking-wider">TECHNICAL SUMMARY:</div>
                    <div className="space-y-1.5 text-[10px] font-sans text-slate-650 font-semibold">
                      {facilityDetails[facilityType].specs.map((spec) => (
                        <div key={spec} className="flex items-center gap-2">
                          <ShieldCheck className="w-3.5 h-3.5 text-blue-600" />
                          <span>{spec}</span>
                        </div>
                      ))}
                    </div>
                  </div>

                  <Button
                    onClick={() => navigate("/consultation")}
                    className="w-full bg-blue-600 hover:bg-blue-700 text-white font-semibold text-xs tracking-wider mt-2 h-10 rounded-lg"
                  >
                    REQUEST FACILITY SURVEY
                    <ArrowRight className="w-3.5 h-3.5 ml-1.5" />
                  </Button>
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
