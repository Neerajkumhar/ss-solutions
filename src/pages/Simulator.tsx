import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { Helmet } from "react-helmet-async";
import { Sliders } from "lucide-react";
import { Infrastructure3DCanvas } from "@/components/Infrastructure3DCanvas";

export const Simulator = () => {
  return (
    <>
      <Helmet>
        <title>Interactive 3D Facility Model | SS Solutions</title>
        <meta
          name="description"
          content="Inspect the SS Solutions 3D Integrated Industrial Complex. Highlights auto-cycle through the electrical grid, plumbing lines, security layouts, and IT networks."
        />
      </Helmet>

      <div className="min-h-screen bg-white text-slate-900">
        <Navbar />

        <main className="pt-28 pb-20">
          <div className="container mx-auto px-4 max-w-7xl">
            
            {/* Header section */}
            <div className="border-b border-slate-100 pb-8 mb-8">
              <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full border border-slate-200 bg-slate-50 mb-4">
                <Sliders className="w-3.5 h-3.5 text-blue-600" />
                <span className="text-[10px] font-sans text-slate-600 font-bold uppercase tracking-wider">
                  Automated Facility Showcase
                </span>
              </div>
              <h1 className="font-display text-4xl md:text-5xl lg:text-6xl font-bold mb-4 text-slate-900 leading-tight">
                Integrated <span className="text-gradient">3D Facility Showcase</span>
              </h1>
              <p className="text-slate-500 text-sm md:text-base max-w-3xl leading-relaxed">
                Observe the automated coordinate tour cycling through key utilities of the industrial park complex, showcasing structural outlines, electrical grids, hydraulic conduits, perimeter security boundaries, and high-speed network fiber runs.
              </p>
            </div>

            {/* Showcase Block */}
            <div className="w-full">
              <div className="relative border border-slate-100 bg-slate-50/50 rounded-2xl p-6 shadow-sm overflow-hidden">
                <div className="flex justify-between items-center border-b border-slate-200/80 pb-3 mb-3">
                  <div className="text-[9.5px] font-sans font-bold text-slate-500 uppercase tracking-wide">
                    SS SOLUTIONS INTEGRATED COMPLEX BLUEPRINT
                  </div>
                  <div className="text-[9.5px] font-sans font-bold text-blue-600 uppercase tracking-wide animate-pulse">
                    LIVE SEQUENCE ACTIVE
                  </div>
                </div>

                <div className="w-full relative min-h-[380px] md:min-h-[500px]">
                  <Infrastructure3DCanvas />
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
