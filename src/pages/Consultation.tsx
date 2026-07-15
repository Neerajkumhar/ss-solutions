import { useState } from "react";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { Helmet } from "react-helmet-async";
import { useNavigate } from "react-router-dom";
import { useToast } from "@/hooks/use-toast";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { 
  CheckCircle2, 
  Clock, 
  Headphones, 
  ChevronDown, 
  ChevronRight, 
  ArrowLeft,
  Send 
} from "lucide-react";

export const Consultation = () => {
  const navigate = useNavigate();
  const { toast } = useToast();
  const [step, setStep] = useState<number>(1);
  const [formData, setFormData] = useState({
    fullName: "",
    email: "",
    companyName: "",
    industry: "Energy & Utilities",
    projectType: "Electrical Upgradation",
    budget: "$10k - $50k",
    timeline: "1-3 Months",
    location: "",
    details: ""
  });

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleNext = () => {
    if (step === 1) {
      if (!formData.fullName || !formData.email) {
        toast({
          title: "Required Fields",
          description: "Please enter your Full Name and Email Address.",
          variant: "destructive"
        });
        return;
      }
    }
    if (step === 2) {
      if (!formData.location) {
        toast({
          title: "Required Fields",
          description: "Please enter the Project Location/City.",
          variant: "destructive"
        });
        return;
      }
    }
    setStep(step + 1);
  };

  const handleBack = () => {
    setStep(step - 1);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.details) {
      toast({
        title: "Required Fields",
        description: "Please describe your project details.",
        variant: "destructive"
      });
      return;
    }

    const waText = `*New Project Proposal Request*
*Name:* ${formData.fullName}
*Email:* ${formData.email}
*Company:* ${formData.companyName || "Not Provided"}
*Industry:* ${formData.industry}
*Project Type:* ${formData.projectType}
*Estimated Budget:* ${formData.budget}
*Timeline:* ${formData.timeline}
*Location:* ${formData.location}
*Description:* ${formData.details}`;

    const whatsappUrl = `https://wa.me/919024491622?text=${encodeURIComponent(waText)}`;
    window.open(whatsappUrl, "_blank");

    toast({
      title: "Request Submitted",
      description: "Opening WhatsApp to send your proposal request."
    });

    setFormData({
      fullName: "",
      email: "",
      companyName: "",
      industry: "Energy & Utilities",
      projectType: "Electrical Upgradation",
      budget: "$10k - $50k",
      timeline: "1-3 Months",
      location: "",
      details: ""
    });
    setStep(1);
  };

  return (
    <>
      <Helmet>
        <title>Request a Project Proposal | SS Solutions</title>
        <meta
          name="description"
          content="Request a professional infrastructure, engineering, or facility management proposal from the team at SS Solutions."
        />
      </Helmet>

      <div className="min-h-screen bg-white text-slate-900">
        <Navbar />

        <main>
          {/* Industrial substation Hero Banner */}
          <section className="relative min-h-[45vh] flex items-center overflow-hidden pt-28 pb-16 bg-slate-950 text-white">
            <div className="absolute inset-0 z-0">
              <img 
                src="https://images.unsplash.com/photo-1581092160607-ee22621dd758?auto=format&fit=crop&w=1600&h=600&q=80" 
                alt="Global Energy Infrastructure Substation" 
                className="w-full h-full object-cover opacity-35" 
              />
              <div className="absolute inset-0 bg-gradient-to-r from-slate-950 via-slate-950/70 to-transparent" />
            </div>

            <div className="container mx-auto px-4 max-w-7xl relative z-10">
              <span className="block text-amber-500 text-xs font-mono font-bold tracking-wider uppercase mb-3">
                PARTNERING FOR EXCELLENCE
              </span>
              <h1 className="font-display text-4xl md:text-5xl lg:text-6xl font-bold mb-4 text-white leading-tight">
                Request a Project Proposal
              </h1>
              <p className="text-slate-200 text-sm md:text-base max-w-3xl leading-relaxed">
                At SS Solutions, we combine industrial-grade reliability with forward-thinking digital strategy. Provide us with your project details, and our senior engineering consultants will craft a precision-driven proposal tailored to your enterprise's operational goals.
              </p>
            </div>
          </section>

          {/* Form and Why Partner split */}
          <section className="py-20 bg-white">
            <div className="container mx-auto px-4 max-w-[1400px]">
              <div className="grid lg:grid-cols-12 gap-12 items-start">
                
                {/* Left Column: Multi-step interactive card */}
                <div className="lg:col-span-8">
                  <div className="bg-white border border-slate-150 rounded-2xl shadow-sm p-8 md:p-10">
                    
                    {/* Wizard Progress indicators */}
                    <div className="flex items-center justify-between border-b border-slate-100 pb-6 mb-8">
                      <span className="text-[10px] font-sans font-bold tracking-wider text-slate-400 uppercase">
                        STEP {step} OF 3
                      </span>
                      <div className="flex gap-1.5">
                        <div className={`w-8 h-1.5 rounded-full transition-all duration-300 ${step >= 1 ? "bg-amber-500" : "bg-slate-200"}`} />
                        <div className={`w-8 h-1.5 rounded-full transition-all duration-300 ${step >= 2 ? "bg-amber-500" : "bg-slate-200"}`} />
                        <div className={`w-8 h-1.5 rounded-full transition-all duration-300 ${step >= 3 ? "bg-amber-500" : "bg-slate-200"}`} />
                      </div>
                    </div>

                    {/* Step 1 Content */}
                    {step === 1 && (
                      <div className="space-y-6">
                        <h2 className="font-display text-2xl font-bold text-slate-900 mb-6">
                          Company & Contact Information
                        </h2>
                        
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                          <div>
                            <label className="text-[10px] font-sans font-bold text-slate-500 mb-2 block uppercase tracking-wider">Full Name</label>
                            <Input
                              name="fullName"
                              value={formData.fullName}
                              onChange={handleInputChange}
                              placeholder="John Doe"
                              className="bg-white border-slate-200 text-slate-805 h-11"
                            />
                          </div>
                          <div>
                            <label className="text-[10px] font-sans font-bold text-slate-500 mb-2 block uppercase tracking-wider">Email Address</label>
                            <Input
                              name="email"
                              type="email"
                              value={formData.email}
                              onChange={handleInputChange}
                              placeholder="john@company.com"
                              className="bg-white border-slate-200 text-slate-805 h-11"
                            />
                          </div>
                        </div>

                        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                          <div>
                            <label className="text-[10px] font-sans font-bold text-slate-500 mb-2 block uppercase tracking-wider">Company Name</label>
                            <Input
                              name="companyName"
                              value={formData.companyName}
                              onChange={handleInputChange}
                              placeholder="Enterprise Global"
                              className="bg-white border-slate-200 text-slate-805 h-11"
                            />
                          </div>
                          <div>
                            <label className="text-[10px] font-sans font-bold text-slate-500 mb-2 block uppercase tracking-wider">Industry</label>
                            <div className="relative">
                              <select
                                name="industry"
                                value={formData.industry}
                                onChange={handleInputChange}
                                className="w-full bg-white border border-slate-200 text-slate-800 h-11 px-3 rounded-lg font-sans text-sm appearance-none cursor-pointer"
                              >
                                <option value="Energy & Utilities">Energy & Utilities</option>
                                <option value="Technology & IT">Technology & IT</option>
                                <option value="Manufacturing & Industrial">Manufacturing & Industrial</option>
                                <option value="Commercial Real Estate">Commercial Real Estate</option>
                                <option value="Government & Municipal">Government & Municipal</option>
                                <option value="Residential Operations">Residential Operations</option>
                              </select>
                              <div className="pointer-events-none absolute inset-y-0 right-0 flex items-center px-3 text-slate-400">
                                <ChevronDown className="w-4 h-4" />
                              </div>
                            </div>
                          </div>
                        </div>

                        <div className="border-t border-slate-100 pt-6 mt-8 flex justify-end">
                          <Button
                            onClick={handleNext}
                            className="bg-[#010e23] hover:bg-slate-900 text-white font-bold h-11 px-6 rounded-lg flex items-center gap-1.5"
                          >
                            <span>Next Step</span>
                            <ChevronRight className="w-4 h-4" />
                          </Button>
                        </div>
                      </div>
                    )}

                    {/* Step 2 Content */}
                    {step === 2 && (
                      <div className="space-y-6">
                        <h2 className="font-display text-2xl font-bold text-slate-900 mb-6">
                          Project Specifications
                        </h2>

                        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                          <div>
                            <label className="text-[10px] font-sans font-bold text-slate-500 mb-2 block uppercase tracking-wider">Project Type</label>
                            <div className="relative">
                              <select
                                name="projectType"
                                value={formData.projectType}
                                onChange={handleInputChange}
                                className="w-full bg-white border border-slate-200 text-slate-800 h-11 px-3 rounded-lg font-sans text-sm appearance-none cursor-pointer"
                              >
                                <option value="Electrical Upgradation">Electrical Upgradation</option>
                                <option value="Structured Cabling">Structured Cabling</option>
                                <option value="Industrial Piping">Industrial Piping</option>
                                <option value="Facility Management & AMC">Facility Management & AMC</option>
                                <option value="Security Integration">Security Integration</option>
                              </select>
                              <div className="pointer-events-none absolute inset-y-0 right-0 flex items-center px-3 text-slate-400">
                                <ChevronDown className="w-4 h-4" />
                              </div>
                            </div>
                          </div>
                          <div>
                            <label className="text-[10px] font-sans font-bold text-slate-500 mb-2 block uppercase tracking-wider">Estimated Budget</label>
                            <div className="relative">
                              <select
                                name="budget"
                                value={formData.budget}
                                onChange={handleInputChange}
                                className="w-full bg-white border border-slate-200 text-slate-800 h-11 px-3 rounded-lg font-sans text-sm appearance-none cursor-pointer"
                              >
                                <option value="Under $10k">Under $10k</option>
                                <option value="$10k - $50k">$10k - $50k</option>
                                <option value="$50k - $250k">$50k - $250k</option>
                                <option value="$250k+">$250k+</option>
                              </select>
                              <div className="pointer-events-none absolute inset-y-0 right-0 flex items-center px-3 text-slate-400">
                                <ChevronDown className="w-4 h-4" />
                              </div>
                            </div>
                          </div>
                        </div>

                        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                          <div>
                            <label className="text-[10px] font-sans font-bold text-slate-500 mb-2 block uppercase tracking-wider">Timeline</label>
                            <div className="relative">
                              <select
                                name="timeline"
                                value={formData.timeline}
                                onChange={handleInputChange}
                                className="w-full bg-white border border-slate-200 text-slate-800 h-11 px-3 rounded-lg font-sans text-sm appearance-none cursor-pointer"
                              >
                                <option value="Immediate">Immediate</option>
                                <option value="1-3 Months">1-3 Months</option>
                                <option value="3-6 Months">3-6 Months</option>
                                <option value="6+ Months">6+ Months</option>
                              </select>
                              <div className="pointer-events-none absolute inset-y-0 right-0 flex items-center px-3 text-slate-400">
                                <ChevronDown className="w-4 h-4" />
                              </div>
                            </div>
                          </div>
                          <div>
                            <label className="text-[10px] font-sans font-bold text-slate-500 mb-2 block uppercase tracking-wider">Project Location / City</label>
                            <Input
                              name="location"
                              value={formData.location}
                              onChange={handleInputChange}
                              placeholder="e.g. Maharashtra, India"
                              className="bg-white border-slate-200 text-slate-805 h-11"
                            />
                          </div>
                        </div>

                        <div className="border-t border-slate-100 pt-6 mt-8 flex justify-between">
                          <Button
                            onClick={handleBack}
                            variant="outline"
                            className="border-slate-200 text-slate-600 hover:bg-slate-50 font-bold h-11 px-6 rounded-lg flex items-center gap-1.5"
                          >
                            <ArrowLeft className="w-4 h-4" />
                            <span>Back</span>
                          </Button>
                          <Button
                            onClick={handleNext}
                            className="bg-[#010e23] hover:bg-slate-900 text-white font-bold h-11 px-6 rounded-lg flex items-center gap-1.5"
                          >
                            <span>Next Step</span>
                            <ChevronRight className="w-4 h-4" />
                          </Button>
                        </div>
                      </div>
                    )}

                    {/* Step 3 Content */}
                    {step === 3 && (
                      <div className="space-y-6">
                        <h2 className="font-display text-2xl font-bold text-slate-900 mb-6">
                          Detailed Requirements & Submit
                        </h2>

                        <div>
                          <label className="text-[10px] font-sans font-bold text-slate-500 mb-2 block uppercase tracking-wider">Detailed Message</label>
                          <Textarea
                            name="details"
                            value={formData.details}
                            onChange={handleInputChange}
                            placeholder="Briefly describe your project or inquiry..."
                            className="bg-white border-slate-200 text-slate-808 min-h-[140px] resize-none font-sans text-sm"
                          />
                        </div>

                        <div className="border-t border-slate-100 pt-6 mt-8 flex justify-between">
                          <Button
                            onClick={handleBack}
                            variant="outline"
                            className="border-slate-200 text-slate-600 hover:bg-slate-50 font-bold h-11 px-6 rounded-lg flex items-center gap-1.5"
                          >
                            <ArrowLeft className="w-4 h-4" />
                            <span>Back</span>
                          </Button>
                          <Button
                            onClick={handleSubmit}
                            className="bg-[#010e23] hover:bg-slate-900 text-white font-bold h-11 px-6 rounded-lg flex items-center gap-2"
                          >
                            <span>Submit Proposal</span>
                            <Send className="w-4 h-4 rotate-45" />
                          </Button>
                        </div>
                      </div>
                    )}

                  </div>
                </div>

                {/* Right Column: Info sidebar */}
                <div className="lg:col-span-4 space-y-6">
                  
                  {/* Why Partner with Us Card */}
                  <div className="bg-[#010e23] text-white rounded-2xl p-6 md:p-8 space-y-6 shadow-sm">
                    <h3 className="font-display text-xl font-bold text-white mb-2">
                      Why Partner with Us?
                    </h3>

                    <div className="space-y-6">
                      {/* Feature 1 */}
                      <div className="flex gap-4">
                        <CheckCircle2 className="w-6 h-6 text-amber-500 flex-shrink-0 mt-0.5" />
                        <div className="text-xs">
                          <h4 className="font-bold text-white mb-1">Certified Excellence</h4>
                          <p className="text-slate-350 leading-relaxed font-normal">
                            Rigorous ISO compliance and industry-leading safety standards across all infrastructure layers.
                          </p>
                        </div>
                      </div>

                      {/* Feature 2 */}
                      <div className="flex gap-4">
                        <Clock className="w-6 h-6 text-amber-500 flex-shrink-0 mt-0.5" />
                        <div className="text-xs">
                          <h4 className="font-bold text-white mb-1">On-Time Delivery</h4>
                          <p className="text-slate-350 leading-relaxed font-normal">
                            Precision project management ensuring milestones are met without technical compromise.
                          </p>
                        </div>
                      </div>

                      {/* Feature 3 */}
                      <div className="flex gap-4">
                        <Headphones className="w-6 h-6 text-amber-500 flex-shrink-0 mt-0.5" />
                        <div className="text-xs">
                          <h4 className="font-bold text-white mb-1">24/7 Enterprise Support</h4>
                          <p className="text-slate-350 leading-relaxed font-normal">
                            Dedicated mission-critical support team available round the clock for asset monitoring.
                          </p>
                        </div>
                      </div>
                    </div>
                  </div>



                </div>

              </div>
            </div>
          </section>

          {/* FAQ section */}
          <section className="py-20 bg-[#f7f9fb] border-t border-slate-100">
            <div className="container mx-auto px-4 max-w-[1400px]">
              
              <div className="text-center mb-12">
                <h2 className="font-display text-3xl font-bold text-slate-900 mb-3">
                  Frequently Asked Questions
                </h2>
                <p className="text-slate-500 text-sm md:text-base max-w-2xl mx-auto font-medium">
                  Get quick answers to common questions about our proposal process and service engagement.
                </p>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {/* FAQ 1 */}
                <div className="bg-white border border-slate-150 rounded-xl p-6 shadow-sm hover:shadow-md transition-all duration-300">
                  <h4 className="font-display font-bold text-slate-800 text-sm md:text-base mb-2">
                    How long for a proposal?
                  </h4>
                  <p className="text-slate-550 text-xs md:text-sm leading-relaxed font-normal">
                    Initial review takes 24-48 hours. Detailed technical proposals are typically delivered within 5-7 business days.
                  </p>
                </div>

                {/* FAQ 2 */}
                <div className="bg-white border border-slate-150 rounded-xl p-6 shadow-sm hover:shadow-md transition-all duration-300">
                  <h4 className="font-display font-bold text-slate-800 text-sm md:text-base mb-2">
                    Do you handle international projects?
                  </h4>
                  <p className="text-slate-550 text-xs md:text-sm leading-relaxed font-normal">
                    Yes, SS Solutions operates globally with regional offices in EMEA, APAC, and North America.
                  </p>
                </div>

                {/* FAQ 3 */}
                <div className="bg-white border border-slate-150 rounded-xl p-6 shadow-sm hover:shadow-md transition-all duration-300">
                  <h4 className="font-display font-bold text-slate-800 text-sm md:text-base mb-2">
                    Are on-site consultations available?
                  </h4>
                  <p className="text-slate-550 text-xs md:text-sm leading-relaxed font-normal">
                    We offer complimentary on-site technical assessments for large-scale enterprise infrastructure projects.
                  </p>
                </div>

                {/* FAQ 4 */}
                <div className="bg-white border border-slate-150 rounded-xl p-6 shadow-sm hover:shadow-md transition-all duration-300">
                  <h4 className="font-display font-bold text-slate-800 text-sm md:text-base mb-2">
                    What certifications do you hold?
                  </h4>
                  <p className="text-slate-550 text-xs md:text-sm leading-relaxed font-normal">
                    We are ISO 9001, 27001, and LEED certified, with specialized engineering licenses in 30+ jurisdictions.
                  </p>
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

export default Consultation;
