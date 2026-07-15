import { Navbar } from "@/components/Navbar";
import { HeroSection } from "@/components/HeroSection";
import { Footer } from "@/components/Footer";
import { GallerySection } from "@/components/GallerySection";
import { Helmet } from "react-helmet-async";
import { 
  ShieldCheck, 
  Briefcase, 
  Users, 
  Clock, 
  Zap, 
  Droplets, 
  Server, 
  ArrowUpRight 
} from "lucide-react";
import { Link } from "react-router-dom";
import { Interactive3DCard } from "@/components/ui/Interactive3DCard";

const Index = () => {
  return (
    <>
      <Helmet>
        <title>SS Solutions | Professional Facility Management & Maintenance Services</title>
        <meta
          name="description"
          content="SS Solutions provides high-quality managed services including Electrical, Plumbing, Security, IT Hardware, and government tender execution."
        />
      </Helmet>

      <div className="min-h-screen bg-white text-slate-900">
        <Navbar />
        
        <main>
          {/* Hero Section containing the clean auto-spinning 3D Facility wireframe */}
          <HeroSection />

          {/* Section: Operational Standards & Stats */}
          <section className="py-20 bg-slate-50/50 border-t border-slate-100 relative">
            <div className="container mx-auto px-4 max-w-7xl">
              
              <div className="grid lg:grid-cols-12 gap-12 items-center">
                
                {/* Left side: Corporate Standards copy */}
                <div className="lg:col-span-7 flex flex-col justify-between">
                  <div className="pr-4">
                    <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-blue-50 border border-blue-100 text-[10px] font-sans text-blue-600 mb-4 uppercase tracking-wider font-bold">
                      Operational Standards
                    </div>
                    <h2 className="font-display text-3xl md:text-4xl font-bold mb-5 leading-tight text-slate-900">
                      High-Reliability Facility Support
                    </h2>
                    <p className="text-slate-500 text-sm leading-relaxed mb-6">
                      SS Solutions maintains high standards in commercial facility maintenance. We align our services with national security standards, regional plumbing regulations, building electrical codes, and rigorous safety protocols.
                    </p>
                    <p className="text-slate-500 text-sm leading-relaxed mb-6">
                      Through a unified coordination system, we eliminate the need for coordinating multiple distinct vendors. Our response team handles all tickets from a single, centralized office, giving facility directors clear oversight.
                    </p>
                  </div>
                </div>

                {/* Right side: Operations summaries */}
                <div className="lg:col-span-5 flex flex-col justify-center">
                  <div className="grid grid-cols-2 gap-4">
                    
                    {/* Stat Item 1 */}
                    <div className="bg-white border border-slate-100 rounded-xl p-5 shadow-sm hover:shadow-md transition-shadow duration-300">
                      <div className="w-9 h-9 rounded bg-blue-50 flex items-center justify-center text-blue-650 mb-4 border border-blue-100">
                        <Users className="w-5 h-5 text-blue-600" />
                      </div>
                      <div className="text-3xl font-bold text-slate-900 tracking-tight">140+</div>
                      <div className="text-xs text-slate-400 font-semibold font-sans mt-1 uppercase">VERIFIED STAFF</div>
                    </div>

                    {/* Stat Item 2 */}
                    <div className="bg-white border border-slate-100 rounded-xl p-5 shadow-sm hover:shadow-md transition-shadow duration-300">
                      <div className="w-9 h-9 rounded bg-blue-50 flex items-center justify-center text-blue-650 mb-4 border border-blue-100">
                        <ShieldCheck className="w-5 h-5 text-blue-600" />
                      </div>
                      <div className="text-3xl font-bold text-slate-900 tracking-tight">100%</div>
                      <div className="text-xs text-slate-400 font-semibold font-sans mt-1 uppercase">SAFETY RATING</div>
                    </div>

                    {/* Stat Item 3 */}
                    <div className="bg-white border border-slate-100 rounded-xl p-5 shadow-sm hover:shadow-md transition-shadow duration-300">
                      <div className="w-9 h-9 rounded bg-blue-50 flex items-center justify-center text-blue-650 mb-4 border border-blue-100">
                        <Briefcase className="w-5 h-5 text-blue-600" />
                      </div>
                      <div className="text-3xl font-bold text-slate-900 tracking-tight">600+</div>
                      <div className="text-xs text-slate-400 font-semibold font-sans mt-1 uppercase">PROJECTS COMPLETED</div>
                    </div>

                    {/* Stat Item 4 */}
                    <div className="bg-white border border-slate-100 rounded-xl p-5 shadow-sm hover:shadow-md transition-shadow duration-300">
                      <div className="w-9 h-9 rounded bg-blue-50 flex items-center justify-center text-blue-650 mb-4 border border-blue-100">
                        <Clock className="w-5 h-5 text-blue-600" />
                      </div>
                      <div className="text-3xl font-bold text-slate-900 tracking-tight">24/7</div>
                      <div className="text-xs text-slate-400 font-semibold font-sans mt-1 uppercase">READY RESPONDERS</div>
                    </div>

                  </div>
                </div>

              </div>

            </div>
          </section>

          {/* Section: Subsystem Modules Showcase */}
          <section className="py-24 relative overflow-hidden bg-white">
            <div className="container mx-auto px-4 max-w-7xl relative z-10">
              
              <div className="text-center max-w-2xl mx-auto mb-16">
                <span className="inline-block text-blue-600 font-sans font-semibold text-xs uppercase tracking-widest mb-3">
                  Core Service Verticals
                </span>
                <h2 className="font-display text-3xl md:text-5xl font-bold mb-5 text-slate-900 leading-tight">
                  Comprehensive Facility Support
                </h2>
                <p className="text-slate-500 text-sm leading-relaxed">
                  We deploy experienced teams, standard safety gear, and custom service level agreements to satisfy high-reliability operational demands.
                </p>
              </div>

              {/* Quick links to page divisions */}
              <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
                
                {/* Service Division 1 */}
                <Interactive3DCard className="h-full">
                  <div className="p-6 border border-slate-100 bg-white rounded-xl h-full flex flex-col justify-between group shadow-sm hover:shadow-md hover:border-slate-350 transition-all duration-300">
                    <div>
                      <div className="w-10 h-10 rounded bg-blue-50 flex items-center justify-center text-blue-605 mb-5 border border-blue-100">
                        <Zap className="w-5 h-5 text-blue-600" />
                      </div>
                      <h3 className="font-display text-lg font-bold text-slate-900 mb-2 font-semibold">
                        Electrical Maintenance
                      </h3>
                      <p className="text-xs text-slate-500 leading-relaxed mb-6">
                        Commercial electrician support. Distribution panel wiring, thermal board scans, cabling overhauls, and backup generator setups.
                      </p>
                    </div>
                    <Link to="/services" className="text-xs font-semibold text-blue-600 hover:text-blue-800 flex items-center gap-1 mt-auto self-start">
                      VIEW DIVISION DETAILS <ArrowUpRight className="w-3.5 h-3.5" />
                    </Link>
                  </div>
                </Interactive3DCard>

                {/* Service Division 2 */}
                <Interactive3DCard className="h-full">
                  <div className="p-6 border border-slate-100 bg-white rounded-xl h-full flex flex-col justify-between group shadow-sm hover:shadow-md hover:border-slate-350 transition-all duration-300">
                    <div>
                      <div className="w-10 h-10 rounded bg-blue-50 flex items-center justify-center text-blue-605 mb-5 border border-blue-100">
                        <Droplets className="w-5 h-5 text-blue-600" />
                      </div>
                      <h3 className="font-display text-lg font-bold text-slate-900 mb-2 font-semibold">
                        Plumbing & Hydraulics
                      </h3>
                      <p className="text-xs text-slate-500 leading-relaxed mb-6">
                        Complete water supply installations, main riser piping, backflow preventer logs, pump room setups, and preventive drainage cleanouts.
                      </p>
                    </div>
                    <Link to="/services" className="text-xs font-semibold text-blue-600 hover:text-blue-800 flex items-center gap-1 mt-auto self-start">
                      VIEW DIVISION DETAILS <ArrowUpRight className="w-3.5 h-3.5" />
                    </Link>
                  </div>
                </Interactive3DCard>

                {/* Service Division 3 */}
                <Interactive3DCard className="h-full">
                  <div className="p-6 border border-slate-100 bg-white rounded-xl h-full flex flex-col justify-between group shadow-sm hover:shadow-md hover:border-slate-350 transition-all duration-300">
                    <div>
                      <div className="w-10 h-10 rounded bg-blue-50 flex items-center justify-center text-blue-605 mb-5 border border-blue-100">
                        <Server className="w-5 h-5 text-blue-600" />
                      </div>
                      <h3 className="font-display text-lg font-bold text-slate-900 mb-2 font-semibold">
                        IT & CCTV Solutions
                      </h3>
                      <p className="text-xs text-slate-500 leading-relaxed mb-6">
                        Structured network cabling, rack assembly, gigabit switches installation, fiber optics, and commercial CCTV camera layouts.
                      </p>
                    </div>
                    <Link to="/services" className="text-xs font-semibold text-blue-600 hover:text-blue-800 flex items-center gap-1 mt-auto self-start">
                      VIEW DIVISION DETAILS <ArrowUpRight className="w-3.5 h-3.5" />
                    </Link>
                  </div>
                </Interactive3DCard>

              </div>
            </div>
          </section>

          {/* 3D Project Roll Showcase */}
          <GallerySection />
        </main>

        <Footer />
      </div>
    </>
  );
};

export default Index;
