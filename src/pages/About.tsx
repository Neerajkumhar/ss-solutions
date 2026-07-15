import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { AboutSection } from "@/components/AboutSection";
import { Helmet } from "react-helmet-async";
import { 
  Rocket, 
  Eye, 
  Settings, 
  ShieldAlert, 
  Lightbulb, 
  ShieldCheck, 
  ThumbsUp,
  Link,
  Mail,
  Star,
  BadgeCheck,
  Gavel,
  ShieldPlus
} from "lucide-react";

export const About = () => {
  const coreValues = [
    {
      icon: BadgeCheck,
      name: "Quality",
      desc: "Uncompromising standards in every detail."
    },
    {
      icon: Gavel,
      name: "Integrity",
      desc: "Honesty and transparency in all operations."
    },
    {
      icon: Lightbulb,
      name: "Innovation",
      desc: "Leveraging technology for better solutions."
    },
    {
      icon: ShieldPlus,
      name: "Safety",
      desc: "Zero-harm environments are our priority."
    },
    {
      icon: ThumbsUp,
      name: "Satisfaction",
      desc: "Exceeding client expectations consistently."
    }
  ];

  const timelineSteps = [
    {
      title: "Established",
      desc: "SS Solutions was founded with a vision to modernize infrastructure management.",
      phase: "Phase 1",
      align: "left"
    },
    {
      title: "First Govt Project",
      desc: "Secured our inaugural major public sector contract, validating our engineering standards.",
      phase: "Phase 2",
      align: "right"
    },
    {
      title: "Expansion",
      desc: "Scaled operations regionally, acquiring specialized equipment and engineering talent.",
      phase: "Phase 3",
      align: "left"
    },
    {
      title: "FM Division",
      desc: "Launched the Facility Management division, offering comprehensive asset lifecycle care.",
      phase: "Phase 4",
      align: "right"
    },
    {
      title: "Multi-Service Leader",
      desc: "Today, we are a fully integrated engineering and facility management powerhouse.",
      phase: "Present",
      align: "left",
      isHighlight: true
    }
  ];

  return (
    <>
      <Helmet>
        <title>About Us | SS Solutions</title>
        <meta
          name="description"
          content="Learn about SS Solutions' operational capability, certified workforce, safety certifications, and integrated facility management expertise."
        />
      </Helmet>

      <div className="min-h-screen bg-white text-slate-900">
        <Navbar />

        <main>
          {/* Header Hero Section with modern industrial facility background */}
          <section className="relative min-h-[50vh] flex items-center justify-center overflow-hidden pt-28 pb-16 bg-slate-950 text-white">
            {/* Background Image with dark overlay */}
            <div className="absolute inset-0 z-0">
              <img 
                src="/about_hero.png" 
                alt="Modern Industrial Facility at Night" 
                className="w-full h-full object-cover opacity-35" 
              />
              <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-slate-950/70 to-transparent" />
            </div>

            <div className="container mx-auto px-4 relative z-10 max-w-7xl text-center">
              <h1 className="font-display text-4xl md:text-6xl font-bold mb-6 text-white leading-tight">
                About SS Solutions
              </h1>
              <p className="text-slate-350 text-sm md:text-lg max-w-3xl leading-relaxed mx-auto">
                Engineering the future with precision, safety, and high-efficiency facility management. We are the trusted partner in professional utility management.
              </p>
            </div>
          </section>

          {/* Section 1: Our Foundation */}
          <section className="py-20 bg-slate-50/50 border-b border-slate-100">
            <div className="container mx-auto px-4 max-w-[1400px]">
              
              <div className="text-center max-w-2xl mx-auto mb-16">
                <h2 className="font-display text-3xl md:text-4xl font-bold mb-4 text-slate-900">Our Foundation</h2>
                <p className="text-slate-500 text-sm leading-relaxed">
                  Built on a legacy of excellence, our mission and values dictate every project we undertake.
                </p>
              </div>

              <div className="grid md:grid-cols-2 gap-8 mb-8">
                {/* Our Mission */}
                <div className="bg-white border border-slate-150 rounded-2xl p-10 shadow-sm hover:shadow-md transition-all duration-300">
                  <div className="w-12 h-12 rounded-xl bg-slate-100 flex items-center justify-center text-slate-700 mb-6">
                    <Rocket className="w-5 h-5 text-slate-750" />
                  </div>
                  <h3 className="font-display text-xl font-bold text-slate-900 mb-4">Our Mission</h3>
                  <p className="text-slate-500 text-sm leading-relaxed font-normal">
                    To deliver unparalleled engineering solutions and facility management services that ensure the structural integrity, efficiency, and longevity of our clients' critical assets, driven by precision and sustainable practices.
                  </p>
                </div>

                {/* Our Vision */}
                <div className="bg-white border border-slate-150 rounded-2xl p-10 shadow-sm hover:shadow-md transition-all duration-300">
                  <div className="w-12 h-12 rounded-xl bg-slate-100 flex items-center justify-center text-slate-700 mb-6">
                    <Eye className="w-5 h-5 text-slate-750" />
                  </div>
                  <h3 className="font-display text-xl font-bold text-slate-900 mb-4">Our Vision</h3>
                  <p className="text-slate-500 text-sm leading-relaxed font-normal">
                    To be the premier global authority in infrastructure asset management, recognized for setting the industry standard in technological innovation, safety protocols, and operational excellence.
                  </p>
                </div>
              </div>

              {/* Core Values sub-section */}
              <div className="mt-20">
                <div className="text-center mb-10">
                  <h3 className="font-display text-2xl md:text-3xl font-bold text-slate-900">Core Values</h3>
                </div>
                
                <div className="grid grid-cols-2 md:grid-cols-5 gap-5">
                  {coreValues.map((val) => (
                    <div 
                      key={val.name} 
                      className="bg-white border border-slate-150 rounded-xl p-6 flex flex-col items-center justify-center text-center h-full shadow-sm hover:shadow-md transition-all duration-300"
                    >
                      <div className="text-slate-900 mb-4">
                        <val.icon className="w-7 h-7 stroke-[1.75]" />
                      </div>
                      <h4 className="font-display text-base font-bold text-slate-900 mb-2">{val.name}</h4>
                      <p className="text-slate-500 text-xs leading-relaxed font-normal">{val.desc}</p>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </section>

          {/* Section: Operational Standards */}
          <AboutSection />

          {/* Section 2: Timeline (Our Journey) */}
          <section className="py-20 bg-slate-50/50 border-t border-b border-slate-100 relative">
            <div className="container mx-auto px-4 max-w-7xl">
              
              <div className="text-center max-w-2xl mx-auto mb-20">
                <h2 className="font-display text-3xl md:text-4xl font-bold mb-4 text-slate-900">Our Journey</h2>
                <p className="text-slate-500 text-sm leading-relaxed">
                  A trajectory defined by continuous growth, strategic expansion, and industry leadership.
                </p>
              </div>

              {/* Vertical Timeline container */}
              <div className="relative max-w-4xl mx-auto py-8">
                {/* Center vertical line */}
                <div className="absolute left-4 md:left-1/2 transform md:-translate-x-1/2 top-0 bottom-0 w-[1px] bg-slate-200" />

                <div className="space-y-12 md:space-y-16">
                  {timelineSteps.map((step, idx) => {
                    const isLeft = step.align === "left";
                    return (
                      <div 
                        key={idx} 
                        className={`relative flex flex-col md:flex-row items-start md:items-center justify-between ${
                          isLeft ? "" : "md:flex-row-reverse"
                        }`}
                      >
                        {/* Center Node */}
                        <div className="absolute left-4 md:left-1/2 transform -translate-x-1/2 z-10 flex items-center justify-center">
                          {step.isHighlight ? (
                            <div className="w-8 h-8 rounded-full bg-amber-500 text-white flex items-center justify-center border-[3px] border-white shadow-sm">
                              <Star className="w-3.5 h-3.5 fill-white text-white" />
                            </div>
                          ) : (
                            <div className="w-6 h-6 rounded-full border-[3px] border-slate-900 bg-white flex items-center justify-center shadow-sm">
                              <div className="w-1.5 h-1.5 rounded-full bg-slate-900" />
                            </div>
                          )}
                        </div>

                        {/* Milestone Card Column */}
                        <div className={`w-full md:w-[calc(50%-28px)] pl-12 md:pl-0 ${
                          isLeft ? "md:text-right" : "md:text-left"
                        }`}>
                          <div className={`border rounded-2xl p-6 md:p-8 shadow-sm hover:shadow-md transition-all duration-300 ${
                            isLeft ? "text-left md:text-right" : "text-left"
                          } ${
                            step.isHighlight 
                              ? "bg-slate-50 border-slate-200" 
                              : "bg-white border-slate-100"
                          }`}>
                            <h4 className="font-display text-lg font-bold text-slate-900 mb-3">{step.title}</h4>
                            <p className="text-slate-500 text-xs leading-relaxed font-medium">{step.desc}</p>
                          </div>
                        </div>

                        {/* Phase Text Column */}
                        <div className={`w-full md:w-[calc(50%-28px)] pl-12 md:pl-0 mt-3 md:mt-0 ${
                          isLeft ? "md:text-left md:pl-8" : "md:text-right md:pr-8"
                        }`}>
                          <span className={`font-sans font-bold ${
                            step.isHighlight 
                              ? "text-slate-900 text-base md:text-lg" 
                              : "text-blue-600/90 text-sm md:text-base"
                          }`}>
                            {step.phase}
                          </span>
                        </div>

                      </div>
                    );
                  })}
                </div>

              </div>

            </div>
          </section>

          {/* Section 3: Leadership (Jonathan Steele profile card) */}
          <section className="py-24 bg-slate-50/50 border-t border-slate-100">
            <div className="container mx-auto px-4 max-w-7xl">
              
              <div className="bg-white border border-slate-150 rounded-2xl overflow-hidden shadow-sm hover:shadow-md transition-shadow duration-300">
                <div className="grid md:grid-cols-12">
                  
                  {/* Photo Column */}
                  <div className="md:col-span-5 relative min-h-[400px] md:min-h-full">
                    <img 
                      src="/jonathan_steele.png" 
                      alt="Jonathan Steele - CEO of SS Solutions" 
                      className="absolute inset-0 w-full h-full object-cover" 
                    />
                  </div>

                  {/* Profile Copy Column */}
                  <div className="md:col-span-7 p-10 md:p-14 md:pl-16 flex flex-col justify-center">
                    <span className="block text-slate-500 font-mono text-[10px] font-bold uppercase tracking-[0.2em] mb-4">
                      LEADERSHIP
                    </span>
                    <h3 className="font-display text-3xl font-bold text-slate-900 mb-2">
                      Jonathan Steele
                    </h3>
                    <p className="text-slate-500 text-sm mb-6">
                      Founder & Chief Executive Officer
                    </p>
                    
                    <hr className="border-slate-100 my-1 mb-8" />
                    
                    <p className="text-slate-600 text-sm leading-relaxed mb-5 font-normal">
                      With over two decades of structural engineering and corporate management experience, Jonathan founded SS Solutions to bridge the gap between heavy infrastructure construction and ongoing technological asset management.
                    </p>
                    <p className="text-slate-650 text-sm leading-relaxed mb-10 font-normal">
                      Under his guidance, the firm has grown from a specialized consultancy into a multi-disciplinary corporation, consistently delivering complex projects on time and maintaining rigorous safety and quality standards across all divisions.
                    </p>

                    <div className="flex gap-3">
                      <a 
                        href="#" 
                        className="w-10 h-10 border border-slate-200 rounded-full flex items-center justify-center text-slate-400 hover:text-slate-700 hover:border-slate-350 transition-colors"
                      >
                        <Link className="w-4 h-4" />
                      </a>
                      <a 
                        href="#" 
                        className="w-10 h-10 border border-slate-200 rounded-full flex items-center justify-center text-slate-400 hover:text-slate-700 hover:border-slate-350 transition-colors"
                      >
                        <Mail className="w-4 h-4" />
                      </a>
                    </div>
                  </div>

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

export default About;
