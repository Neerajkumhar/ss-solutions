import { useState } from "react";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { Helmet } from "react-helmet-async";
import { 
  Phone, 
  Mail, 
  MapPin, 
  Send, 
  ChevronDown 
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { useToast } from "@/hooks/use-toast";

const faqItems = [
  {
    q: "What is the standard lead time for infrastructure projects?",
    a: "Lead times vary based on scope, but typical civic electrification and cabling infrastructure projects range from 12 to 24 months from tender approval to final commissioning."
  },
  {
    q: "Do you handle government-funded infrastructure projects?",
    a: "Yes, SS Solutions is fully certified to bid and execute municipal, state, and central government utility tenders under safe compliance protocols."
  },
  {
    q: "How do your Annual Maintenance Contracts (AMC) work?",
    a: "Our AMCs provide pre-scheduled preventive maintenance visits, priority emergency callouts under 4 hours SLA, and structured system health audits."
  },
  {
    q: "Can we request on-site consultation outside the US?",
    a: "While our primary engineering hubs are located in major Indian and metropolitan US tech corridors, we provide consultant deployments globally on a case-by-case basis."
  }
];

export const Contact = () => {
  const { toast } = useToast();
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [openFaq, setOpenFaq] = useState<number | null>(null);

  const toggleFaq = (index: number) => {
    setOpenFaq(openFaq === index ? null : index);
  };

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setIsSubmitting(true);
    
    const formData = new FormData(e.currentTarget);
    const data = {
      name: formData.get("name"),
      company: formData.get("company"),
      service: formData.get("service"),
      message: formData.get("message")
    };

    if (!data.name || !data.message) {
      toast({
        title: "Missing Required Fields",
        description: "Please fill in your Full Name and Message.",
        variant: "destructive"
      });
      setIsSubmitting(false);
      return;
    }

    // Build WhatsApp message matching the form options
    const waText = `*New Contact Enquiry*
*Name:* ${data.name}
*Company:* ${data.company || "Not Provided"}
*Service Interest:* ${data.service}
*Message:* ${data.message}`;

    const whatsappUrl = `https://wa.me/919024491622?text=${encodeURIComponent(waText)}`;
    window.open(whatsappUrl, "_blank");

    toast({
      title: "Enquiry Sent",
      description: "Opening WhatsApp to send your enquiry."
    });

    (e.target as HTMLFormElement).reset();
    setIsSubmitting(false);
  };

  return (
    <>
      <Helmet>
        <title>Contact Us | SS Solutions</title>
        <meta
          name="description"
          content="Contact SS Solutions for facility dispatches, maintenance tenders, or technical facility support enquiries."
        />
      </Helmet>

      <div className="min-h-screen bg-white text-slate-900">
        <Navbar />

        <main>
          {/* Hero Section with Cityscape Sunset background */}
          <section className="relative min-h-[45vh] flex items-center overflow-hidden pt-28 pb-16 bg-slate-950 text-white">
            <div className="absolute inset-0 z-0">
              <img 
                src="https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?auto=format&fit=crop&w=1600&h=600&q=80" 
                alt="Cityscape Sunset Skyscraper" 
                className="w-full h-full object-cover opacity-35" 
              />
              <div className="absolute inset-0 bg-gradient-to-r from-slate-950 via-slate-950/80 to-transparent" />
            </div>

            <div className="container mx-auto px-4 max-w-7xl relative z-10">
              <h1 className="font-display text-4xl md:text-5xl lg:text-6xl font-bold mb-4 text-white leading-tight">
                Let's Build Something Together
              </h1>
              <p className="text-slate-200 text-sm md:text-base max-w-2xl leading-relaxed">
                Get in touch with our expert team for your infrastructure, engineering, and facility management needs.
              </p>
            </div>
          </section>

          {/* Accent Emergency support Ribbon */}
          <div className="bg-[#f59e0b] py-4 text-[#010e23] border-b border-amber-600/20">
            <div className="container mx-auto px-4 max-w-[1400px] flex flex-col md:flex-row items-center justify-between gap-4">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-full bg-[#010e23] flex items-center justify-center text-[#f59e0b] shadow-sm flex-shrink-0">
                  <Phone className="w-5 h-5" />
                </div>
                <div>
                  <div className="text-[9px] font-sans font-bold uppercase tracking-wider text-[#010e23]/80">
                    24/7 PRIORITY SUPPORT
                  </div>
                  <div className="text-sm md:text-base font-display font-bold text-[#010e23]">
                    Emergency Maintenance Line Available
                  </div>
                </div>
              </div>
              <div>
                <a 
                  href="tel:1-800-SS-SOLUTIONS" 
                  className="bg-[#010e23] hover:bg-slate-900 text-white font-bold text-xs px-5 py-3 rounded-lg flex items-center gap-2 transition-all duration-200"
                >
                  <Phone className="w-3.5 h-3.5" />
                  <span>Call Now: 1-800-SS-SOLUTIONS</span>
                </a>
              </div>
            </div>
          </div>

          {/* Corporate Connect Form split */}
          <section className="py-20 bg-white">
            <div className="container mx-auto px-4 max-w-[1400px]">
              <div className="grid lg:grid-cols-12 gap-12 items-start">
                
                {/* Left Column: Switchboard detail links */}
                <div className="lg:col-span-5 space-y-8">
                  <div>
                    <h2 className="font-display text-3xl font-bold text-slate-900 mb-4">
                      Corporate Connect
                    </h2>
                    <p className="text-slate-500 text-sm leading-relaxed max-w-md">
                      Our global headquarters and regional offices are staffed with lead engineers and asset managers ready to assist with your inquiries.
                    </p>
                  </div>

                  <div className="space-y-6">
                    {/* Switchboard */}
                    <div className="flex items-start gap-4">
                      <div className="w-10 h-10 rounded-lg bg-blue-50 border border-blue-100 flex items-center justify-center text-blue-600 flex-shrink-0">
                        <Phone className="w-4 h-4" />
                      </div>
                      <div className="text-xs">
                        <div className="text-slate-400 font-sans font-bold text-[9px] uppercase tracking-wider mb-0.5">Central Switchboard</div>
                        <div className="text-slate-800 font-bold text-sm">+1 (555) 012-3456</div>
                        <div className="text-slate-500 mt-0.5 font-medium">Mon-Fri, 9:00 AM - 6:00 PM EST</div>
                      </div>
                    </div>

                    {/* Email */}
                    <div className="flex items-start gap-4">
                      <div className="w-10 h-10 rounded-lg bg-blue-50 border border-blue-100 flex items-center justify-center text-blue-600 flex-shrink-0">
                        <Mail className="w-4 h-4" />
                      </div>
                      <div className="text-xs">
                        <div className="text-slate-400 font-sans font-bold text-[9px] uppercase tracking-wider mb-0.5">Email Correspondence</div>
                        <div className="text-slate-800 font-bold text-sm">inquiries@ss-solutions.org</div>
                        <div className="text-slate-500 mt-0.5 font-medium">Average response time: 4 hours</div>
                      </div>
                    </div>

                    {/* Address */}
                    <div className="flex items-start gap-4">
                      <div className="w-10 h-10 rounded-lg bg-blue-50 border border-blue-100 flex items-center justify-center text-blue-600 flex-shrink-0">
                        <MapPin className="w-4 h-4" />
                      </div>
                      <div className="text-xs">
                        <div className="text-slate-400 font-sans font-bold text-[9px] uppercase tracking-wider mb-0.5">Global Headquarters</div>
                        <div className="text-slate-800 font-bold text-sm">88 Engineering Way, Suite 400</div>
                        <div className="text-slate-500 mt-0.5 font-medium">Innovation District, Boston, MA 02210</div>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Right Column: Contact form box */}
                <div className="lg:col-span-7">
                  <div className="bg-white border border-slate-150 p-8 md:p-10 rounded-2xl shadow-sm">
                    <form onSubmit={handleSubmit} className="space-y-6">
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                        {/* Name */}
                        <div>
                          <label htmlFor="name" className="text-[10px] font-sans font-bold text-slate-500 mb-2 block uppercase tracking-wider">Full Name</label>
                          <Input
                            id="name"
                            name="name"
                            type="text"
                            placeholder="John Doe"
                            required
                            className="bg-white border-slate-200 text-slate-800 focus:border-blue-500 focus:ring-1 focus:ring-blue-500 h-11 font-sans text-sm"
                          />
                        </div>

                        {/* Company */}
                        <div>
                          <label htmlFor="company" className="text-[10px] font-sans font-bold text-slate-500 mb-2 block uppercase tracking-wider">Company Name</label>
                          <Input
                            id="company"
                            name="company"
                            type="text"
                            placeholder="Infrastructure Corp"
                            className="bg-white border-slate-200 text-slate-800 focus:border-blue-500 focus:ring-1 focus:ring-blue-500 h-11 font-sans text-sm"
                          />
                        </div>
                      </div>

                      {/* Service Dropdown */}
                      <div>
                        <label htmlFor="service" className="text-[10px] font-sans font-bold text-slate-500 mb-2 block uppercase tracking-wider">Service Interest</label>
                        <div className="relative">
                          <select
                            id="service"
                            name="service"
                            defaultValue="Infrastructure Planning"
                            className="w-full bg-white border border-slate-200 text-slate-800 focus:border-blue-500 focus:ring-1 focus:ring-blue-500 h-11 px-3 rounded-lg font-sans text-sm appearance-none cursor-pointer"
                          >
                            <option value="Infrastructure Planning">Infrastructure Planning</option>
                            <option value="Electrical Engineering">Electrical Engineering</option>
                            <option value="Facility Management">Facility Management</option>
                            <option value="Industrial Piping">Industrial Piping</option>
                            <option value="Structural Construction">Structural Construction</option>
                          </select>
                          <div className="pointer-events-none absolute inset-y-0 right-0 flex items-center px-3 text-slate-400">
                            <ChevronDown className="w-4 h-4" />
                          </div>
                        </div>
                      </div>

                      {/* Message */}
                      <div>
                        <label htmlFor="message" className="text-[10px] font-sans font-bold text-slate-500 mb-2 block uppercase tracking-wider">Detailed Message</label>
                        <Textarea
                          id="message"
                          name="message"
                          placeholder="Briefly describe your project or inquiry..."
                          required
                          className="bg-white border-slate-200 text-slate-800 focus:border-blue-500 focus:ring-1 focus:ring-blue-500 min-h-[120px] resize-none font-sans text-sm"
                        />
                      </div>

                      {/* Submit */}
                      <Button
                        type="submit"
                        disabled={isSubmitting}
                        className="w-full bg-[#010e23] hover:bg-slate-900 text-white font-bold h-12 rounded-lg flex items-center justify-center gap-2"
                      >
                        {isSubmitting ? "Sending..." : "Send Inquiry"}
                        <Send className="w-4 h-4 rotate-45" />
                      </Button>
                    </form>
                  </div>
                </div>

              </div>
            </div>
          </section>

          {/* Strategic Presence Map Section */}
          <section className="py-20 bg-slate-50 border-t border-b border-slate-100">
            <div className="container mx-auto px-4 max-w-[1400px]">
              <div className="text-center mb-12">
                <h2 className="font-display text-3xl font-bold text-slate-900 mb-3">
                  Strategic Presence
                </h2>
                <p className="text-slate-500 text-sm md:text-base max-w-2xl mx-auto font-medium">
                  Visit us at our central engineering hub located in the heart of the tech corridor.
                </p>
              </div>

              {/* Google Map Container */}
              <div className="relative h-[450px] w-full rounded-2xl overflow-hidden border border-slate-200/80 shadow-sm bg-slate-100">
                <iframe
                  src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3578.04764375498!2d73.02288167541714!3d26.260117077042143!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x39418dcaf4306809%3A0xba2f9a0cecadfea!2sIStart%20Nest%20Incubation%20Center!5e0!3m2!1sen!2sin!4v1784103865732!5m2!1sen!2sin"
                  className="w-full h-full border-0"
                  allowFullScreen
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                  title="SS Solutions Headquarters Location Map"
                />
              </div>

            </div>
          </section>

          {/* Frequently Asked Questions FAQ Section */}
          <section className="py-24 bg-white">
            <div className="container mx-auto px-4 max-w-[1400px]">
              <div className="grid lg:grid-cols-12 gap-12 items-start">
                
                {/* Left Column heading */}
                <div className="lg:col-span-4 space-y-4">
                  <span className="block text-amber-500 text-xs font-mono font-bold tracking-wider uppercase">
                    KNOWLEDGE BASE
                  </span>
                  <h2 className="font-display text-4xl font-bold text-slate-900">
                    Frequently Asked Questions
                  </h2>
                  <p className="text-slate-550 text-sm leading-relaxed font-normal">
                    Common inquiries from our government and enterprise partners regarding our engineering processes.
                  </p>
                </div>

                {/* Right Column accordion list */}
                <div className="lg:col-span-8 space-y-4">
                  {faqItems.map((item, idx) => {
                    const isOpen = openFaq === idx;
                    return (
                      <div 
                        key={idx} 
                        className="bg-white border border-slate-150 rounded-xl p-5 shadow-sm hover:shadow-md transition-all duration-300"
                      >
                        <button
                          onClick={() => toggleFaq(idx)}
                          className="w-full flex items-center justify-between text-left font-display font-bold text-slate-800 hover:text-blue-600 transition-colors"
                        >
                          <span className="text-sm md:text-base">{item.q}</span>
                          <ChevronDown className={`w-4 h-4 text-slate-400 transition-transform duration-200 ${isOpen ? "rotate-180 text-blue-600" : ""}`} />
                        </button>
                        <div className={`overflow-hidden transition-all duration-300 ${isOpen ? "max-h-40 mt-3 border-t border-slate-100 pt-3" : "max-h-0"}`}>
                          <p className="text-slate-500 text-xs md:text-sm leading-relaxed font-normal">{item.a}</p>
                        </div>
                      </div>
                    );
                  })}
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

export default Contact;
