import { useState, useEffect } from "react";
import { Navbar } from "@/components/Navbar";
import { HeroSection } from "@/components/HeroSection";
import { Footer } from "@/components/Footer";
import { AboutSection } from "@/components/AboutSection";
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
  ArrowUpRight,
  Landmark,
  PlusSquare,
  Factory,
  GraduationCap,
  Store,
  Shield,
  Wrench,
  Building2,
  Building
} from "lucide-react";
import { Link } from "react-router-dom";
import { Interactive3DCard } from "@/components/ui/Interactive3DCard";
import { Button } from "@/components/ui/button";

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



          {/* Section: Trusted Across Critical Sectors */}
          <section className="py-24 border-b border-slate-100 bg-white">
            <div className="container mx-auto px-4 max-w-7xl">
              
              <div className="text-center max-w-2xl mx-auto mb-16">
                <h2 className="font-display text-3xl md:text-4xl font-bold mb-4 text-slate-900 leading-tight">
                  Trusted Across Critical Sectors
                </h2>
                <p className="text-slate-500 text-sm leading-relaxed max-w-xl mx-auto">
                  We deploy engineering & maintenance operations across diverse industries under strict compliance SLAs.
                </p>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-6">
                
                {/* Government */}
                <div className="bg-white border border-slate-150 rounded-xl p-8 hover:shadow-md transition-all duration-300">
                  <div className="w-10 h-10 rounded-lg bg-slate-50 border border-slate-200/50 flex items-center justify-center text-slate-700 mb-6">
                    <Landmark className="w-5 h-5 text-slate-650" />
                  </div>
                  <h3 className="font-display text-lg font-bold text-slate-900 mb-3">Government</h3>
                  <p className="text-slate-500 text-xs leading-relaxed font-medium">
                    Safe, regulatory-compliant solutions for municipal buildings, civic utilities, and public works operations.
                  </p>
                </div>

                {/* Healthcare */}
                <div className="bg-white border border-slate-150 rounded-xl p-8 hover:shadow-md transition-all duration-300">
                  <div className="w-10 h-10 rounded-lg bg-slate-50 border border-slate-200/50 flex items-center justify-center text-slate-700 mb-6">
                    <PlusSquare className="w-5 h-5 text-slate-650" />
                  </div>
                  <h3 className="font-display text-lg font-bold text-slate-900 mb-3">Healthcare</h3>
                  <p className="text-slate-500 text-xs leading-relaxed font-medium">
                    Critical facilities management ensuring continuous power, hygiene, and zero operational downtime for hospitals.
                  </p>
                </div>

                {/* Manufacturing */}
                <div className="bg-white border border-slate-150 rounded-xl p-8 hover:shadow-md transition-all duration-300">
                  <div className="w-10 h-10 rounded-lg bg-slate-50 border border-slate-200/50 flex items-center justify-center text-slate-700 mb-6">
                    <Factory className="w-5 h-5 text-slate-650" />
                  </div>
                  <h3 className="font-display text-lg font-bold text-slate-900 mb-3">Manufacturing</h3>
                  <p className="text-slate-500 text-xs leading-relaxed font-medium">
                    Heavy-duty infrastructure supporting industrial cabling, high-voltage distribution, and plant automation.
                  </p>
                </div>

                {/* Education */}
                <div className="bg-white border border-slate-150 rounded-xl p-8 hover:shadow-md transition-all duration-300">
                  <div className="w-10 h-10 rounded-lg bg-slate-50 border border-slate-200/50 flex items-center justify-center text-slate-700 mb-6">
                    <GraduationCap className="w-5 h-5 text-slate-650" />
                  </div>
                  <h3 className="font-display text-lg font-bold text-slate-900 mb-3">Education</h3>
                  <p className="text-slate-500 text-xs leading-relaxed font-medium">
                    Structured campus-wide networking, security surveillance, and facility upkeep for universities.
                  </p>
                </div>

                {/* Retail */}
                <div className="bg-white border border-slate-150 rounded-xl p-8 hover:shadow-md transition-all duration-300">
                  <div className="w-10 h-10 rounded-lg bg-slate-50 border border-slate-200/50 flex items-center justify-center text-slate-700 mb-6">
                    <Store className="w-5 h-5 text-slate-650" />
                  </div>
                  <h3 className="font-display text-lg font-bold text-slate-900 mb-3">Retail</h3>
                  <p className="text-slate-500 text-xs leading-relaxed font-medium">
                    Comprehensive electrical fit-outs, fire safety, and AMC contracts across multi-location outlets.
                  </p>
                </div>

              </div>
            </div>
          </section>

          {/* Section: Operational Standards */}
          <AboutSection />

          {/* Section: Precision Control Banner */}
          <section className="relative py-32 flex items-center justify-center overflow-hidden bg-slate-950 text-white text-center">
            {/* Background Image with dark overlay */}
            <div className="absolute inset-0 z-0">
              <img 
                src="/control_center.png" 
                alt="Infrastructure Control Center" 
                className="w-full h-full object-cover opacity-45" 
              />
              <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-transparent to-slate-950" />
            </div>

            <div className="container mx-auto px-4 relative z-10 max-w-7xl">
              <h2 className="font-display text-4xl md:text-5xl font-bold mb-6 text-white leading-tight">
                Precision Control. Global Impact.
              </h2>
              <p className="text-slate-300 text-sm md:text-base max-w-2xl mx-auto leading-relaxed mb-8">
                Our state-of-the-art control centers provide real-time monitoring and 24/7 operational excellence across all infrastructure projects, ensuring maximum uptime and rapid response capabilities.
              </p>
              <Link to="/about">
                <Button className="bg-amber-500 hover:bg-amber-600 text-slate-950 font-bold text-xs tracking-wider px-8 h-12 rounded-lg border-none shadow-none">
                  Learn About Our Operations
                </Button>
              </Link>
            </div>
          </section>

          {/* Section: Comprehensive Engineering Services */}
          <section className="py-24 bg-slate-50/50 border-b border-slate-100">
            <div className="container mx-auto px-4 max-w-7xl">
              
              <div className="text-center max-w-2xl mx-auto mb-16">
                <h2 className="font-display text-3xl md:text-4xl font-bold mb-4 text-slate-900 leading-tight">
                  Comprehensive Engineering Services
                </h2>
                <p className="text-slate-500 text-sm leading-relaxed max-w-xl mx-auto">
                  Expertise across disciplines to ensure structural integrity, operational efficiency, and security.
                </p>
              </div>

              {/* Grid with 4 clean columns */}
              <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
                
                {/* Electrical Card */}
                <div className="bg-white border border-slate-150 rounded-xl p-8 hover:shadow-md transition-all duration-300">
                  <div className="w-10 h-10 rounded-lg bg-slate-50 border border-slate-200/50 flex items-center justify-center text-slate-700 mb-6">
                    <Zap className="w-5 h-5 text-slate-650" />
                  </div>
                  <h3 className="font-display text-lg font-bold text-slate-900 mb-3">Electrical</h3>
                  <p className="text-slate-500 text-xs leading-relaxed font-medium">
                    Complete electrical engineering, from high-voltage distribution to precision internal wiring.
                  </p>
                </div>

                {/* IT Infrastructure Card */}
                <div className="bg-white border border-slate-150 rounded-xl p-8 hover:shadow-md transition-all duration-300">
                  <div className="w-10 h-10 rounded-lg bg-slate-50 border border-slate-200/50 flex items-center justify-center text-slate-700 mb-6">
                    <Server className="w-5 h-5 text-slate-650" />
                  </div>
                  <h3 className="font-display text-lg font-bold text-slate-900 mb-3">IT Infrastructure</h3>
                  <p className="text-slate-500 text-xs leading-relaxed font-medium">
                    Robust network design, server room construction, and enterprise connectivity solutions.
                  </p>
                </div>

                {/* Security Systems Card */}
                <div className="bg-white border border-slate-150 rounded-xl p-8 hover:shadow-md transition-all duration-300">
                  <div className="w-10 h-10 rounded-lg bg-slate-50 border border-slate-200/50 flex items-center justify-center text-slate-700 mb-6">
                    <Shield className="w-5 h-5 text-slate-650" />
                  </div>
                  <h3 className="font-display text-lg font-bold text-slate-900 mb-3">Security systems</h3>
                  <p className="text-slate-500 text-xs leading-relaxed font-medium">
                    Integrated access control, surveillance, and perimeter security implementations.
                  </p>
                </div>

                {/* Plumbing Card */}
                <div className="bg-white border border-slate-150 rounded-xl p-8 hover:shadow-md transition-all duration-300">
                  <div className="w-10 h-10 rounded-lg bg-slate-50 border border-slate-200/50 flex items-center justify-center text-slate-700 mb-6">
                    <Wrench className="w-5 h-5 text-slate-650" />
                  </div>
                  <h3 className="font-display text-lg font-bold text-slate-900 mb-3">Plumbing</h3>
                  <p className="text-slate-500 text-xs leading-relaxed font-medium">
                    Industrial and commercial plumbing design, installation, and preventative maintenance.
                  </p>
                </div>

              </div>

            </div>
          </section>

          {/* Section: Strategic Partnerships */}
          <section className="py-24 bg-white">
            <div className="container mx-auto px-4 max-w-7xl">
              <div className="grid md:grid-cols-12 gap-12 items-center">
                
                {/* Copy Column */}
                <div className="md:col-span-6">
                  <h2 className="font-display text-3xl md:text-4xl font-bold mb-6 text-slate-900 leading-tight">
                    Strategic Partnerships
                  </h2>
                  <p className="text-slate-500 text-sm leading-relaxed mb-10">
                    We collaborate closely with government agencies and private sector leaders to deliver complex, large-scale infrastructure projects that define the future of urban development.
                  </p>
                  
                  <div>
                    <span className="block text-slate-400 text-[10px] font-bold uppercase tracking-widest mb-4">
                      OUR PARTNERS
                    </span>
                    <div className="flex items-center gap-6 text-slate-400">
                      <Landmark className="w-6 h-6" />
                      <Building2 className="w-6 h-6" />
                      <Building className="w-6 h-6" />
                      <Factory className="w-6 h-6" />
                    </div>
                  </div>
                </div>

                {/* Image Column */}
                <div className="md:col-span-6">
                  <div className="rounded-2xl overflow-hidden shadow-lg border border-slate-100">
                    <img 
                      src="/board_meeting.png" 
                      alt="Strategic Review Board Meeting" 
                      className="w-full h-auto object-cover aspect-[4/3]" 
                    />
                  </div>
                </div>

              </div>
            </div>
          </section>

          {/* 3D Project Roll Showcase */}
          <GallerySection />

          {/* Section: Stats Ribbon */}
          <section className="py-12 bg-[#030712] border-t border-slate-900 text-white">
            <div className="container mx-auto px-4 max-w-7xl">
              <div className="grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
                
                <div>
                  <div className="text-2xl md:text-3xl font-mono font-bold text-amber-500">500+</div>
                  <div className="text-[10px] text-slate-400 font-bold tracking-wider mt-1 uppercase">PROJECTS COMPLETED</div>
                </div>

                <div>
                  <div className="text-2xl md:text-3xl font-mono font-bold text-amber-500">15+</div>
                  <div className="text-[10px] text-slate-400 font-bold tracking-wider mt-1 uppercase">STATES COVERED</div>
                </div>

                <div>
                  <div className="text-2xl md:text-3xl font-mono font-bold text-amber-500">24/7</div>
                  <div className="text-[10px] text-slate-400 font-bold tracking-wider mt-1 uppercase">SUPPORT AVAILABLE</div>
                </div>

                <div>
                  <div className="text-2xl md:text-3xl font-mono font-bold text-amber-500">Zero</div>
                  <div className="text-[10px] text-slate-400 font-bold tracking-wider mt-1 uppercase">SAFETY INCIDENTS</div>
                </div>

              </div>
            </div>
          </section>
        </main>

        <Footer />
      </div>
    </>
  );
};

export default Index;
