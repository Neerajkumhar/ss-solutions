import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Checkbox } from "@/components/ui/checkbox";
import { Label } from "@/components/ui/label";
import { useToast } from "@/hooks/use-toast";
import { ArrowLeft, Send, Activity, Terminal } from "lucide-react";
import { useNavigate } from "react-router-dom";

export const ConsultationForm = () => {
  const navigate = useNavigate();
  const { toast } = useToast();
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [selectedServices, setSelectedServices] = useState<string[]>([]);

  const serviceOptions = [
    "Electrical Services",
    "Plumbing Services",
    "Security Services",
    "IT Hardware / Networking",
    "Work Order / Tender Execution",
    "Carpentry Services",
    "HouseKeeping Services",
    "Not Sure",
  ];

  const clientTypeOptions = [
    "Individual / Home Owner",
    "Business / Office",
    "Industry / Factory",
    "Government / Tender Authority",
  ];

  const urgencyOptions = [
    "Immediate",
    "Today",
    "Tomorrow",
    "3 Days",
  ];

  const handleServiceToggle = (service: string) => {
    setSelectedServices((prev) =>
      prev.includes(service)
        ? prev.filter((s) => s !== service)
        : [...prev, service]
    );
  };

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setIsSubmitting(true);

    const formData = new FormData(e.currentTarget);
    const data = {
      fullName: formData.get("fullName"),
      phone: formData.get("phone"),
      email: formData.get("email"),
      clientType: formData.get("clientType"),
      services: selectedServices,
      location: formData.get("location"),
      details: formData.get("details"),
      urgency: formData.get("urgency"),
      consent: formData.get("consent") === "on",
    };

    if (!data.fullName || !data.phone || !data.clientType || selectedServices.length === 0 || !data.location || !data.consent) {
      toast({
        title: "Missing Required Fields",
        description: "Please fill in all required fields",
        variant: "destructive",
      });
      setIsSubmitting(false);
      return;
    }

    const whatsappMessage = `*Free Consultation Request*

*Full Name:* ${data.fullName}
*Phone:* ${data.phone}
*Email:* ${data.email || "Not provided"}
*Client Type:* ${data.clientType}
*Services:* ${selectedServices.join(", ")}
*Location:* ${data.location}
*Details:* ${data.details || "Not provided"}
*Urgency:* ${data.urgency || "Not specified"}`;

    const whatsappUrl = `https://wa.me/919024491622?text=${encodeURIComponent(whatsappMessage)}`;
    window.open(whatsappUrl, "_blank");

    toast({
      title: "Consultation Request Compiled!",
      description: "WhatsApp will open to transmit your request payload.",
    });
    
    (e.target as HTMLFormElement).reset();
    setSelectedServices([]);
    setIsSubmitting(false);
  };

  return (
    <section className="min-h-screen bg-background pt-28 pb-16 relative">
      {/* Background Matrix Grid */}
      <div className="absolute inset-0 bg-[linear-gradient(rgba(255,255,255,0.002)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.002)_1px,transparent_1px)] bg-[size:40px_40px] opacity-40 pointer-events-none" />

      <div className="container mx-auto px-4 max-w-2xl relative z-10">
        
        {/* Header navigation back control */}
        <div className="mb-8">
          <Button
            variant="outline"
            onClick={() => navigate("/")}
            className="mb-6 hover:bg-slate-900 border-slate-800 text-slate-400 hover:text-white font-mono text-xs"
          >
            <ArrowLeft className="mr-2 h-4.5 w-4.5" />
            RETURN TO CORE HUB
          </Button>
          
          <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded border border-cyan-500/20 bg-cyan-950/30 backdrop-blur-md mb-4">
            <Terminal className="w-3.5 h-3.5 text-cyan-400" />
            <span className="text-[10px] font-mono text-cyan-300 tracking-wider">
              CONSULTATION COMPILER // REQUEST PAYLOAD
            </span>
          </div>

          <h1 className="font-display text-4xl md:text-5xl font-bold mb-4 text-white leading-tight">
            Configure <span className="text-gradient">Solution Profile</span>
          </h1>
          <p className="text-slate-400 text-sm md:text-base leading-relaxed">
            Specify your structural requirements, verify active options, and compile a request payload to open a direct dispatch channel.
          </p>
        </div>

        {/* Cyberpunk Form HUD Container */}
        <div className="hud-box bg-slate-950/75 border border-slate-800 p-8 rounded-xl relative overflow-hidden">
          <div className="absolute inset-0 scanline opacity-[0.05] pointer-events-none" />
          
          <div className="flex items-center gap-2 border-b border-slate-900 pb-3 mb-6 font-mono text-xs text-slate-400">
            <Activity className="w-4 h-4 text-cyan-500 animate-pulse" />
            PROFILE CONFIGURATION SYSTEM // V3.0
          </div>

          <form onSubmit={handleSubmit} className="space-y-6">
            
            {/* Full Name */}
            <div>
              <Label htmlFor="fullName" className="text-xs font-mono text-slate-400 mb-2 block uppercase">
                Name / Client Entity *
              </Label>
              <Input
                id="fullName"
                name="fullName"
                type="text"
                placeholder="Enter full name or company"
                required
                className="bg-slate-900/60 border-slate-800 text-slate-200 focus:border-cyan-500/80 h-11"
              />
            </div>

            {/* Phone Number */}
            <div>
              <Label htmlFor="phone" className="text-xs font-mono text-slate-400 mb-2 block uppercase">
                Direct Contact Hotline *
              </Label>
              <Input
                id="phone"
                name="phone"
                type="tel"
                placeholder="Enter contact number"
                required
                className="bg-slate-900/60 border-slate-800 text-slate-200 focus:border-cyan-500/80 h-11"
              />
            </div>

            {/* Email Address */}
            <div>
              <Label htmlFor="email" className="text-xs font-mono text-slate-400 mb-2 block uppercase">
                Secure Email Address
              </Label>
              <Input
                id="email"
                name="email"
                type="email"
                placeholder="Enter email address"
                className="bg-slate-900/60 border-slate-800 text-slate-200 focus:border-cyan-500/80 h-11"
              />
            </div>

            {/* Client Type */}
            <div>
              <Label htmlFor="clientType" className="text-xs font-mono text-slate-400 mb-2 block uppercase">
                Entity Classification *
              </Label>
              <Select name="clientType" required>
                <SelectTrigger className="bg-slate-900/60 border-slate-800 text-slate-200 focus:border-cyan-500/80 h-11">
                  <SelectValue placeholder="Select classification profile" />
                </SelectTrigger>
                <SelectContent className="bg-slate-950 border-slate-800 text-slate-300">
                  {clientTypeOptions.map((option) => (
                    <SelectItem key={option} value={option} className="hover:bg-slate-900">
                      {option}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>

            {/* Service Requirement */}
            <div>
              <Label className="text-xs font-mono text-slate-400 mb-3 block uppercase">
                Integrate Subsystem Modules *
              </Label>
              <div className="space-y-3 bg-slate-900/40 p-4 rounded-lg border border-slate-850">
                {serviceOptions.map((service) => (
                  <div key={service} className="flex items-center gap-3">
                    <Checkbox
                      id={service}
                      checked={selectedServices.includes(service)}
                      onCheckedChange={() => handleServiceToggle(service)}
                      className="w-4.5 h-4.5 border-slate-700 data-[state=checked]:bg-cyan-500 data-[state=checked]:text-slate-950"
                    />
                    <label
                      htmlFor={service}
                      className="text-xs font-mono text-slate-300 cursor-pointer flex-1 select-none"
                    >
                      {service}
                    </label>
                  </div>
                ))}
              </div>
            </div>

            {/* Service Location */}
            <div>
              <Label htmlFor="location" className="text-xs font-mono text-slate-400 mb-2 block uppercase">
                Operations Location *
              </Label>
              <Input
                id="location"
                name="location"
                type="text"
                placeholder="Enter city / sector address"
                required
                className="bg-slate-900/60 border-slate-800 text-slate-200 focus:border-cyan-500/80 h-11"
              />
            </div>

            {/* Requirement Details */}
            <div>
              <Label htmlFor="details" className="text-xs font-mono text-slate-400 mb-2 block uppercase">
                Logged Requirements Specs
              </Label>
              <Textarea
                id="details"
                name="details"
                placeholder="Detail technical requirements, tender IDs, scope parameters..."
                className="bg-slate-900/60 border-slate-800 text-slate-200 focus:border-cyan-500/80 min-h-[120px] resize-none"
              />
            </div>

            {/* Urgency Level */}
            <div>
              <Label htmlFor="urgency" className="text-xs font-mono text-slate-400 mb-2 block uppercase">
                Dispatch Urgency Level
              </Label>
              <Select name="urgency">
                <SelectTrigger className="bg-slate-900/60 border-slate-800 text-slate-200 focus:border-cyan-500/80 h-11">
                  <SelectValue placeholder="Select dispatch timeline" />
                </SelectTrigger>
                <SelectContent className="bg-slate-950 border-slate-800 text-slate-300">
                  {urgencyOptions.map((option) => (
                    <SelectItem key={option} value={option}>
                      {option}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>

            {/* Consent Checkbox */}
            <div className="flex items-start gap-3 bg-cyan-950/20 p-4 rounded-lg border border-cyan-500/10">
              <Checkbox
                id="consent"
                name="consent"
                required
                className="w-4.5 h-4.5 mt-0.5 border-slate-700 data-[state=checked]:bg-cyan-500 data-[state=checked]:text-slate-950"
              />
              <label htmlFor="consent" className="text-xs text-slate-450 leading-relaxed cursor-pointer select-none">
                I authorize SS Solutions dispatchers to contact me regarding this request payload *
              </label>
            </div>

            {/* Submit Button */}
            <Button
              type="submit"
              size="lg"
              className="w-full bg-cyan-500 hover:bg-cyan-600 text-slate-950 font-mono tracking-wider text-xs h-12"
              disabled={isSubmitting}
            >
              {isSubmitting ? "TRANSMITTING DATA..." : "TRANSMIT SOLUTIONS PAYLOAD"}
              <Send className="ml-2 h-3.5 w-3.5" />
            </Button>

            <p className="text-[9px] font-mono text-slate-500 text-center uppercase tracking-wide">
              payload targets dispatcher via whatsapp: +91 90244 91622
            </p>
          </form>
        </div>
      </div>
    </section>
  );
};
