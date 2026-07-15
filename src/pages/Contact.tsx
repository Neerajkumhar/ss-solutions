import { useState } from "react";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { Helmet } from "react-helmet-async";
import { 
  Terminal, 
  Send, 
  Phone, 
  Mail, 
  MessageSquare, 
  MapPin,
  Activity,
  Globe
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
    const waText = `*New Contact Message*
*Name:* ${data.name}
*Email:* ${data.email}
*Subject:* ${data.subject || "General Enquiry"}
*Message:* ${data.message}`;

    const whatsappUrl = `https://wa.me/919024491622?text=${encodeURIComponent(waText)}`;
    window.open(whatsappUrl, "_blank");

    toast({
      title: "Payload Dispatched",
      description: "Opening WhatsApp to send your message."
    });

    (e.target as HTMLFormElement).reset();
    setIsSubmitting(false);
  };

  return (
    <>
      <Helmet>
        <title>Contact Command HQ | SS Solutions</title>
        <meta
          name="description"
          content="Contact SS Solutions Command Headquarters for commercial or government facility dispatches, maintenance tenders, or technical support."
        />
      </Helmet>

      <div className="min-h-screen bg-background">
        <Navbar />

        <main className="pt-28 pb-20">
          <div className="container mx-auto px-4 max-w-7xl">
            
            {/* Header section */}
            <div className="border-b border-slate-900 pb-10 mb-12">
              <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded border border-cyan-500/20 bg-cyan-950/30 backdrop-blur-md mb-6">
                <Terminal className="w-3.5 h-3.5 text-cyan-400" />
                <span className="text-[10px] font-mono text-cyan-300 tracking-wider">
                  COMMUNICATION BACKPLANE // CONTACT HQ
                </span>
              </div>
              <h1 className="font-display text-4xl md:text-5xl lg:text-6xl font-bold mb-4 text-white leading-tight">
                Contact <span className="text-gradient">Command HQ</span>
              </h1>
              <p className="text-slate-400 text-sm md:text-base max-w-3xl leading-relaxed">
                Connect with our dispatcher terminal. Request immediate facility dispatches, submit tender documents, or consult on commercial maintenance contracts.
              </p>
            </div>

            {/* Split Page */}
            <div className="grid lg:grid-cols-12 gap-12 items-stretch">
              
              {/* Left Column: Terminal contact information */}
              <div className="lg:col-span-5 flex flex-col justify-between">
                <div>
                  <h2 className="font-display text-2xl font-bold text-white mb-6 leading-snug">
                    Emergency Dispatch & Division Channels
                  </h2>
                  <p className="text-slate-400 text-sm leading-relaxed mb-8">
                    SS Solutions maintains standby responder crews across electrical grids, commercial piping, network routers, and access control. Contact any node below for logging immediate support tickets.
                  </p>
                </div>

                {/* Cyberpunk terminal card with information */}
                <div className="hud-box bg-slate-950/80 border border-slate-800 p-6 rounded-xl flex-1 flex flex-col justify-between min-h-[300px]">
                  <div className="space-y-6">
                    <div className="text-[10px] text-slate-500 border-b border-slate-900 pb-2 mb-2 flex justify-between font-mono">
                      <span>CHANNELS SUMMARY</span>
                      <span className="text-emerald-400 animate-pulse">● SECURED DIRECT</span>
                    </div>

                    {/* Channel 1: Phone */}
                    <a href="tel:+919024491622" className="flex items-start gap-4 group cursor-pointer">
                      <div className="w-9 h-9 rounded bg-cyan-500/10 flex items-center justify-center text-cyan-400 border border-cyan-500/20 flex-shrink-0 group-hover:bg-cyan-500/20 group-hover:border-cyan-500 transition-all">
                        <Phone className="w-4 h-4" />
                      </div>
                      <div className="font-mono text-xs">
                        <div className="text-slate-500 uppercase text-[9px] mb-0.5">TELEPHONE BACKPLANE</div>
                        <div className="text-slate-200 font-bold group-hover:text-cyan-400 transition-colors">+91 90244 91622</div>
                        <div className="text-[10px] text-slate-500 mt-0.5">Direct dispatch hotline // 24/7 available</div>
                      </div>
                    </a>

                    {/* Channel 2: WhatsApp */}
                    <a href="https://wa.me/919024491622" target="_blank" rel="noreferrer" className="flex items-start gap-4 group cursor-pointer">
                      <div className="w-9 h-9 rounded bg-emerald-500/10 flex items-center justify-center text-emerald-400 border border-emerald-500/20 flex-shrink-0 group-hover:bg-emerald-500/20 group-hover:border-emerald-500 transition-all">
                        <MessageSquare className="w-4 h-4" />
                      </div>
                      <div className="font-mono text-xs">
                        <div className="text-slate-500 uppercase text-[9px] mb-0.5">WHATSAPP CHAT DISPATCH</div>
                        <div className="text-slate-200 font-bold group-hover:text-emerald-400 transition-colors">Start Live Chat</div>
                        <div className="text-[10px] text-slate-500 mt-0.5">Prompt response in under 5 minutes</div>
                      </div>
                    </a>

                    {/* Channel 3: Email */}
                    <a href="mailto:info@sssolutions.com" className="flex items-start gap-4 group cursor-pointer">
                      <div className="w-9 h-9 rounded bg-cyan-500/10 flex items-center justify-center text-cyan-400 border border-cyan-500/20 flex-shrink-0 group-hover:bg-cyan-500/20 group-hover:border-cyan-500 transition-all">
                        <Mail className="w-4 h-4" />
                      </div>
                      <div className="font-mono text-xs">
                        <div className="text-slate-500 uppercase text-[9px] mb-0.5">EMAIL NETWORK ROUTE</div>
                        <div className="text-slate-200 font-bold group-hover:text-cyan-400 transition-colors">info@sssolutions.com</div>
                        <div className="text-[10px] text-slate-500 mt-0.5">Tender bids & compliance uploads</div>
                      </div>
                    </a>

                    {/* Channel 4: Address */}
                    <div className="flex items-start gap-4">
                      <div className="w-9 h-9 rounded bg-slate-900 flex items-center justify-center text-slate-400 border border-slate-800 flex-shrink-0">
                        <MapPin className="w-4 h-4" />
                      </div>
                      <div className="font-mono text-xs">
                        <div className="text-slate-500 uppercase text-[9px] mb-0.5">PHYSICAL STATION COORDS</div>
                        <div className="text-slate-200 font-bold">Mumbai, Maharashtra, India</div>
                        <div className="text-[10px] text-slate-500 mt-0.5">Corporate HQ & dispatcher terminal</div>
                      </div>
                    </div>
                  </div>

                  <div className="text-[9px] font-mono text-slate-600 mt-6 border-t border-slate-900 pt-3 flex justify-between items-center">
                    <span className="flex items-center gap-1">
                      <Globe className="w-3.5 h-3.5 text-cyan-500" />
                      SYS ACTIVE: GLOBAL
                    </span>
                    <span>DELAYS: ZERO</span>
                  </div>
                </div>
              </div>

              {/* Right Column: Dispatch request message form */}
              <div className="lg:col-span-7">
                <div className="hud-box bg-slate-950/75 border border-slate-800 p-8 rounded-xl relative overflow-hidden h-full flex flex-col justify-center">
                  <div className="absolute inset-0 scanline opacity-[0.05] pointer-events-none" />
                  
                  <div className="flex items-center gap-2 border-b border-slate-900 pb-3 mb-6 font-mono text-xs text-slate-300">
                    <Activity className="w-4 h-4 text-cyan-400 animate-pulse" />
                    SUBMIT ENQUIRY PAYLOAD
                  </div>

                  <form onSubmit={handleSubmit} className="space-y-6">
                    {/* Full Name */}
                    <div>
                      <label htmlFor="name" className="text-xs font-mono text-slate-400 mb-2 block uppercase">Name / Entity Name *</label>
                      <Input
                        id="name"
                        name="name"
                        type="text"
                        placeholder="Enter your name or entity"
                        required
                        className="bg-slate-900/60 border-slate-800 text-slate-200 focus:border-cyan-500/80 h-11"
                      />
                    </div>

                    {/* Email */}
                    <div>
                      <label htmlFor="email" className="text-xs font-mono text-slate-400 mb-2 block uppercase">Secure Email Route *</label>
                      <Input
                        id="email"
                        name="email"
                        type="email"
                        placeholder="Enter your email address"
                        required
                        className="bg-slate-900/60 border-slate-800 text-slate-200 focus:border-cyan-500/80 h-11"
                      />
                    </div>

                    {/* Subject */}
                    <div>
                      <label htmlFor="subject" className="text-xs font-mono text-slate-400 mb-2 block uppercase">Enquiry Subject</label>
                      <Input
                        id="subject"
                        name="subject"
                        type="text"
                        placeholder="Tender bid, maintenance, security dispatch, etc."
                        className="bg-slate-900/60 border-slate-800 text-slate-200 focus:border-cyan-500/80 h-11"
                      />
                    </div>

                    {/* Message */}
                    <div>
                      <label htmlFor="message" className="text-xs font-mono text-slate-400 mb-2 block uppercase">Message Payload Details *</label>
                      <Textarea
                        id="message"
                        name="message"
                        placeholder="Detail your facility services requirements, tender details, or request direct callbacks."
                        required
                        className="bg-slate-900/60 border-slate-800 text-slate-200 focus:border-cyan-500/80 min-h-[140px] resize-none"
                      />
                    </div>

                    {/* Submit */}
                    <Button
                      type="submit"
                      disabled={isSubmitting}
                      className="w-full bg-cyan-500 hover:bg-cyan-600 text-slate-950 font-mono tracking-wider text-xs h-12"
                    >
                      {isSubmitting ? "TRANSMITTING PAYLOAD..." : "DISPATCH MESSAGE PAYLOAD"}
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
