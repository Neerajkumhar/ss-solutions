import { useState } from "react";
import { Button } from "@/components/ui/button";
import { ArrowRight, Check } from "lucide-react";
import { useNavigate } from "react-router-dom";
import { Infrastructure3DCanvas } from "./Infrastructure3DCanvas";

export const HeroSection = () => {
  const navigate = useNavigate();
  const [selectedLayer, setSelectedLayer] = useState<string>("all");

  const highlights = [
    { id: "all", label: "Overview", desc: "Complete facility outline showing all utility structures and connections." },
    { id: "electrical", label: "Power Grid", desc: "Electrical distribution panels, primary conduits, and backup generator networks." },
    { id: "plumbing", label: "Hydraulics", desc: "Water supply systems, main riser pipes, reserve storage tanks, and flow valves." },
    { id: "security", label: "Security System", desc: "Integrated camera placements, monitoring hubs, and access control terminals." },
    { id: "it", label: "IT Networks", desc: "Structured data backbones, server rack modules, and wireless routing points." }
  ];

  return (
    <section className="relative min-h-[90vh] flex items-center justify-center hero-gradient overflow-hidden pt-28 pb-16 bg-white">
      {/* Soft background grid lines */}
      <div className="absolute inset-0 bg-[linear-gradient(rgba(15,23,42,0.015)_1px,transparent_1px),linear-gradient(90deg,rgba(15,23,42,0.015)_1px,transparent_1px)] bg-[size:50px_50px] opacity-100 pointer-events-none" />

      <div className="container mx-auto px-4 relative z-10 max-w-7xl">
        <div className="grid lg:grid-cols-12 gap-12 items-center">
          
          {/* Left Column: Heading and Core Copy */}
          <div className="lg:col-span-6 flex flex-col text-left">
            
            {/* Professional Badging */}
            <div className="inline-flex items-center gap-2 self-start px-3 py-1.5 rounded-full border border-slate-200 bg-slate-50 mb-6">
              <span className="w-1.5 h-1.5 rounded-full bg-blue-600" />
              <span className="text-[10px] font-sans text-slate-600 font-bold uppercase tracking-wider">
                Integrated Facility Solutions
              </span>
            </div>

            {/* Main Headline */}
            <h1 className="font-display text-4xl md:text-5xl lg:text-6xl font-bold mb-6 text-slate-900 leading-tight">
              Professional Care for{" "}
              <span className="text-gradient font-extrabold tracking-tight">Modern Infrastructure</span>
            </h1>

            {/* Subheadline */}
            <p className="text-slate-500 text-base leading-relaxed max-w-xl mb-8">
              SS Solutions provides comprehensive maintenance, security, and IT services. We help businesses keep their operations running smoothly with certified professionals, safety compliance, and 24/7 readiness.
            </p>

            {/* Feature Checkmarks List */}
            <div className="grid grid-cols-2 gap-3 mb-8">
              {[
                "Certified Engineers & Technicians",
                "Fully Background-Verified Staff",
                "Strict Safety & Code Compliance",
                "24/7 Dedicated Emergency Support"
              ].map((feature) => (
                <div key={feature} className="flex items-start gap-2.5 text-xs text-slate-600">
                  <div className="w-4 h-4 rounded-full bg-blue-50 border border-blue-100 flex items-center justify-center flex-shrink-0 text-blue-600">
                    <Check className="w-2.5 h-2.5" />
                  </div>
                  <span>{feature}</span>
                </div>
              ))}
            </div>

            {/* Main Action Buttons */}
            <div className="flex flex-wrap gap-4 items-center">
              <Button 
                size="lg" 
                onClick={() => navigate("/consultation")}
                className="bg-blue-600 hover:bg-blue-700 text-white font-medium text-xs tracking-wider"
              >
                REQUEST A FREE QUOTE
                <ArrowRight className="ml-2 h-4 w-4" />
              </Button>
              <Button 
                variant="outline" 
                size="lg" 
                onClick={() => navigate("/services")}
                className="border-slate-200 bg-white text-slate-600 hover:bg-slate-50 hover:text-slate-900 font-medium text-xs tracking-wider"
              >
                OUR SERVICES
              </Button>
            </div>
          </div>

          {/* Right Column: Decorative 3D Wireframe */}
          <div className="lg:col-span-6 w-full flex flex-col justify-center">
            <div className="relative border border-slate-100 bg-slate-50/50 rounded-2xl p-6 overflow-hidden shadow-sm">
              <div className="absolute top-4 left-4 text-[9px] font-sans font-semibold text-slate-500 tracking-wider">
                Interactive Building Blueprint
              </div>
              <div className="absolute top-4 right-4 text-[9px] font-sans font-semibold text-slate-500">
                Spin View Active
              </div>

              {/* 3D Canvas */}
              <div className="w-full relative mt-4">
                <Infrastructure3DCanvas 
                  selectedLayer={selectedLayer} 
                  interactive={false} 
                />
              </div>

              {/* Simple Clean Layer Toggles */}
              <div className="mt-6 border-t border-slate-200/80 pt-4">
                <div className="text-[10px] font-sans font-semibold text-slate-605 tracking-wide mb-2.5">
                  Select Utility Layout View:
                </div>
                <div className="flex flex-wrap gap-1.5">
                  {highlights.map((h) => (
                    <button
                      key={h.id}
                      type="button"
                      onClick={() => setSelectedLayer(h.id)}
                      className={`px-3 py-1.5 rounded text-[10px] font-sans font-semibold tracking-wide transition-all border ${
                        selectedLayer === h.id
                          ? "bg-slate-900 text-white border-slate-900"
                          : "bg-white text-slate-500 border-slate-200 hover:bg-slate-50 hover:text-slate-800"
                      }`}
                    >
                      {h.label}
                    </button>
                  ))}
                </div>
                <p className="text-[11px] text-slate-400 font-sans font-medium mt-3 leading-relaxed">
                  {highlights.find(h => h.id === selectedLayer)?.desc}
                </p>
              </div>

            </div>
          </div>

        </div>
      </div>
    </section>
  );
};
