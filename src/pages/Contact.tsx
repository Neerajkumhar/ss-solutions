import { useState } from "react";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { Helmet } from "react-helmet-async";
import { 
  Phone, 
  Mail, 
  MessageSquare, 
  MapPin,
  Send,
  Building2
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { useToast } from "@/hooks/use-toast";

export const Contact = () => {
  const { toast } = useToast();
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setIsSubmitting(true);
    
    const formData = new FormData(e.currentTarget);
    const data = {
      name: formData.get("name"),
      email: formData.get("email"),
      subject: formData.get("subject"),
      message: formData.get("message")
    };

    if (!data.name || !data.email || !data.message) {
      toast({
        title: "Missing Required Fields",
        description: "Please fill in Name, Email, and Message.",
        variant: "destructive"
      });
      setIsSubmitting(false);
      return;
    }

    // Build WhatsApp message
    const waText = `*New Contact Enquiry*
*Name:* ${data.name}
*Email:* ${data.email}
*Subject:* ${data.subject || "General Enquiry"}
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

        <main className="pt-28 pb-20">
          <div className="container mx-auto px-4 max-w-7xl">
            
            {/* Header section */}
            <div className="border-b border-slate-100 pb-10 mb-12">
              <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full border border-slate-200 bg-slate-50 mb-6">
                <Building2 className="w-3.5 h-3.5 text-blue-600" />
                <span className="text-[10px] font-sans text-slate-655 font-bold uppercase tracking-wider">
                  Contact Information
                </span>
              </div>
              <h1 className="font-display text-4xl md:text-5xl lg:text-6xl font-bold mb-4 text-slate-900 leading-tight">
                Contact Our <span className="text-gradient">Support HQ</span>
              </h1>
              <p className="text-slate-500 text-sm md:text-base max-w-3xl leading-relaxed">
                Get in touch with our operations center. Request a facility service, submit maintenance requirements, or send general enquiries.
              </p>
            </div>

            {/* Split Page */}
            <div className="grid lg:grid-cols-12 gap-12 items-stretch">
              
              {/* Left Column: Contact information cards */}
              <div className="lg:col-span-5 flex flex-col justify-between">
                <div>
                  <h2 className="font-display text-2xl font-bold text-slate-900 mb-6 leading-snug">
                    Dedicated Support Channels
                  </h2>
                  <p className="text-slate-500 text-sm leading-relaxed mb-8">
                    SS Solutions maintains standby service teams across electrical, plumbing, network, and security services. Contact us through any of the channels below for immediate assistance.
                  </p>
                </div>

                {/* Clean white info card */}
                <div className="border border-slate-150 bg-white p-6 rounded-xl flex-1 flex flex-col justify-between shadow-sm min-h-[300px]">
                  <div className="space-y-6">
                    <div className="text-[10px] text-slate-400 border-b border-slate-100 pb-2 mb-2 font-sans font-bold uppercase tracking-wide">
                      Direct Channels
                    </div>

                    {/* Phone */}
                    <a href="tel:+919024491622" className="flex items-start gap-4 group cursor-pointer">
                      <div className="w-9 h-9 rounded bg-blue-50 flex items-center justify-center text-blue-600 border border-blue-100 flex-shrink-0 group-hover:bg-blue-100 group-hover:border-blue-300 transition-all">
                        <Phone className="w-4 h-4" />
                      </div>
                      <div className="text-xs">
                        <div className="text-slate-405 font-sans font-bold text-[9px] mb-0.5 uppercase tracking-wide">Telephone Hotline</div>
                        <div className="text-slate-800 font-bold group-hover:text-blue-600 transition-colors">+91 90244 91622</div>
                        <div className="text-[10px] text-slate-500 mt-0.5 font-medium">24/7 Available for emergency support</div>
                      </div>
                    </a>

                    {/* WhatsApp */}
                    <a href="https://wa.me/919024491622" target="_blank" rel="noreferrer" className="flex items-start gap-4 group cursor-pointer">
                      <div className="w-9 h-9 rounded bg-green-50 flex items-center justify-center text-green-600 border border-green-100 flex-shrink-0 group-hover:bg-green-100 group-hover:border-green-300 transition-all">
                        <MessageSquare className="w-4 h-4" />
                      </div>
                      <div className="text-xs">
                        <div className="text-slate-405 font-sans font-bold text-[9px] mb-0.5 uppercase tracking-wide">WhatsApp Support</div>
                        <div className="text-slate-800 font-bold group-hover:text-green-600 transition-colors">Start Live Chat</div>
                        <div className="text-[10px] text-slate-500 mt-0.5 font-medium">Instant messaging response</div>
                      </div>
                    </a>

                    {/* Email */}
                    <a href="mailto:info@sssolutions.com" className="flex items-start gap-4 group cursor-pointer">
                      <div className="w-9 h-9 rounded bg-blue-50 flex items-center justify-center text-blue-600 border border-blue-100 flex-shrink-0 group-hover:bg-blue-100 group-hover:border-blue-300 transition-all">
                        <Mail className="w-4 h-4" />
                      </div>
                      <div className="text-xs">
                        <div className="text-slate-405 font-sans font-bold text-[9px] mb-0.5 uppercase tracking-wide">Email Channel</div>
                        <div className="text-slate-800 font-bold group-hover:text-blue-600 transition-colors">info@sssolutions.com</div>
                        <div className="text-[10px] text-slate-500 mt-0.5 font-medium">Send tender proposals & specifications</div>
                      </div>
                    </a>

                    {/* Address */}
                    <div className="flex items-start gap-4">
                      <div className="w-9 h-9 rounded bg-slate-50 flex items-center justify-center text-slate-500 border border-slate-100 flex-shrink-0">
                        <MapPin className="w-4 h-4" />
                      </div>
                      <div className="text-xs">
                        <div className="text-slate-405 font-sans font-bold text-[9px] mb-0.5 uppercase tracking-wide">Office Address</div>
                        <div className="text-slate-800 font-bold">Mumbai, Maharashtra, India</div>
                        <div className="text-[10px] text-slate-500 mt-0.5 font-medium">Corporate Headquarters & Operations</div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              {/* Right Column: Enquiry message form */}
              <div className="lg:col-span-7">
                <div className="bg-white border border-slate-100 p-8 rounded-xl shadow-sm h-full flex flex-col justify-center">
                  
                  <h3 className="text-sm font-bold text-slate-900 border-b border-slate-100 pb-3 mb-6 font-sans">
                    Send an Enquiry
                  </h3>

                  <form onSubmit={handleSubmit} className="space-y-6">
                    {/* Full Name */}
                    <div>
                      <label htmlFor="name" className="text-xs font-sans font-semibold text-slate-500 mb-2 block uppercase">Your Name / Entity *</label>
                      <Input
                        id="name"
                        name="name"
                        type="text"
                        placeholder="Enter your name or entity"
                        required
                        className="bg-white border-slate-200 text-slate-800 focus:border-blue-500 focus:ring-1 focus:ring-blue-500 h-11 font-sans"
                      />
                    </div>

                    {/* Email */}
                    <div>
                      <label htmlFor="email" className="text-xs font-sans font-semibold text-slate-500 mb-2 block uppercase">Email Address *</label>
                      <Input
                        id="email"
                        name="email"
                        type="email"
                        placeholder="Enter your email address"
                        required
                        className="bg-white border-slate-200 text-slate-800 focus:border-blue-500 focus:ring-1 focus:ring-blue-500 h-11 font-sans"
                      />
                    </div>

                    {/* Subject */}
                    <div>
                      <label htmlFor="subject" className="text-xs font-sans font-semibold text-slate-500 mb-2 block uppercase">Subject</label>
                      <Input
                        id="subject"
                        name="subject"
                        type="text"
                        placeholder="Tender bid, maintenance, security service, etc."
                        className="bg-white border-slate-200 text-slate-800 focus:border-blue-500 focus:ring-1 focus:ring-blue-500 h-11 font-sans"
                      />
                    </div>

                    {/* Message */}
                    <div>
                      <label htmlFor="message" className="text-xs font-sans font-semibold text-slate-500 mb-2 block uppercase">Your Message *</label>
                      <Textarea
                        id="message"
                        name="message"
                        placeholder="Detail your requirements, tender details, or request a call back."
                        required
                        className="bg-white border-slate-200 text-slate-800 focus:border-blue-500 focus:ring-1 focus:ring-blue-500 min-h-[140px] resize-none font-sans"
                      />
                    </div>

                    {/* Submit */}
                    <Button
                      type="submit"
                      disabled={isSubmitting}
                      className="w-full bg-blue-600 hover:bg-blue-700 text-white font-medium text-xs tracking-wider h-12 rounded-lg font-sans"
                    >
                      {isSubmitting ? "SENDING MESSAGE..." : "SEND ENQUIRY MESSAGE"}
                      <Send className="w-3.5 h-3.5 ml-2" />
                    </Button>
                  </form>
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

export default Contact;
