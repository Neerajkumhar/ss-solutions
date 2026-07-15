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

      <div className="container mx-auto px-4 relative z-10 max-w-7xl">
        <div className="grid lg:grid-cols-12 gap-12 items-center">
          
          {/* Left Column: Heading and Core Copy */}
          <div className="lg:col-span-5 flex flex-col text-center lg:text-left items-center lg:items-start">
            
            {/* Main Headline */}
            <h1 className="font-display text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-bold mb-6 text-slate-900 leading-tight">
              Professional Care for{" "}
              <span className="text-gradient font-extrabold tracking-tight">Modern Infrastructure</span>
            </h1>

            {/* Subheadline */}
            <p className="text-slate-500 text-sm sm:text-base leading-relaxed max-w-xl mb-8 mx-auto lg:mx-0">
              SS Solutions provides comprehensive maintenance, security, and IT services. We help businesses keep their operations running smoothly with certified professionals, safety compliance, and 24/7 readiness.
            </p>

            {/* Feature Checkmarks List */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 mb-8 w-full max-w-md lg:max-w-none mx-auto lg:mx-0 text-left">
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
            <div className="flex flex-col sm:flex-row gap-4 items-center justify-center lg:justify-start w-full">
              <Button 
                size="lg" 
                onClick={() => navigate("/consultation")}
                className="w-full sm:w-auto bg-blue-600 hover:bg-blue-700 text-white font-medium text-xs tracking-wider"
              >
                REQUEST A FREE QUOTE
                <ArrowRight className="ml-2 h-4 w-4" />
              </Button>
              <Button 
                variant="outline" 
                size="lg" 
                onClick={() => navigate("/services")}
                className="w-full sm:w-auto border-slate-200 bg-white text-slate-600 hover:bg-slate-50 hover:text-slate-900 font-medium text-xs tracking-wider"
              >
                OUR SERVICES
              </Button>
            </div>
          </div>

          {/* Right Column: Decorative 3D Wireframe */}
          <div className="lg:col-span-7 w-full relative flex items-center justify-center">
            {/* 3D Canvas placed directly on hero grid background */}
            <div className="w-full relative">
              <Infrastructure3DCanvas />
            </div>
          </div>

        </div>
      </div>
    </section>
  );
};
