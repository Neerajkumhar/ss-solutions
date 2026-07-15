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
            <div className="w-full relative">
              <Infrastructure3DCanvas />
            </div>

          </div>
        </main>

        <Footer />
      </div>
    </>
  );
};

export default Simulator;
