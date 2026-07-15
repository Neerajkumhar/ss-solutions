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
import { ArrowLeft, Send, Activity, Settings } from "lucide-react";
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
      title: "Request Sent!",
      description: "Opening WhatsApp to send your request.",
    });
    
    (e.target as HTMLFormElement).reset();
    setSelectedServices([]);
    setIsSubmitting(false);
  };

  return (
    <section className="min-h-screen bg-white pt-28 pb-16 relative text-slate-900">
      {/* Soft background grid lines */}
      <div className="absolute inset-0 bg-[linear-gradient(rgba(15,23,42,0.012)_1px,transparent_1px),linear-gradient(90deg,rgba(15,23,42,0.012)_1px,transparent_1px)] bg-[size:40px_40px] opacity-100 pointer-events-none" />

      <div className="container mx-auto px-4 max-w-2xl relative z-10">
        
        {/* Back navigation control */}
        <div className="mb-8">
          <Button
            variant="outline"
            onClick={() => navigate("/")}
            className="mb-6 hover:bg-slate-50 border-slate-200 text-slate-500 hover:text-slate-950 font-sans font-medium text-xs tracking-wide"
          >
            <ArrowLeft className="mr-2 h-4.5 w-4.5" />
            Return to Home Page
          </Button>
          
          <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full border border-slate-200 bg-slate-50 mb-4">
            <Settings className="w-3.5 h-3.5 text-blue-600" />
            <span className="text-[10px] font-sans text-slate-650 font-bold uppercase tracking-wider">
              Service Request Panel
            </span>
          </div>

          <h1 className="font-display text-4xl md:text-5xl font-bold mb-4 text-slate-900 leading-tight">
            Request a <span className="text-gradient">Free Consultation</span>
          </h1>
          <p className="text-slate-500 text-sm md:text-base leading-relaxed">
            Fill in your operational requirements, choose the services needed, and our team will get in touch with you shortly.
          </p>
        </div>

        {/* Clean Form Container */}
        <div className="bg-white border border-slate-100 p-8 rounded-xl relative shadow-sm">
          
          <div className="flex items-center gap-2 border-b border-slate-100 pb-3 mb-6 font-sans font-semibold text-xs text-slate-500">
            <Activity className="w-4 h-4 text-blue-600" />
            FACILITY SERVICES ENQUIRY FORM
          </div>

          <form onSubmit={handleSubmit} className="space-y-6">
            
            {/* Full Name */}
            <div>
              <Label htmlFor="fullName" className="text-xs font-sans font-semibold text-slate-600 mb-2 block uppercase">
                Contact Name / Company Entity *
              </Label>
              <Input
                id="fullName"
                name="fullName"
                type="text"
                placeholder="Enter full name or entity"
                required
                className="bg-white border-slate-200 text-slate-805 focus:border-blue-500 focus:ring-1 focus:ring-blue-500 h-11"
              />
            </div>

            {/* Phone Number */}
            <div>
              <Label htmlFor="phone" className="text-xs font-sans font-semibold text-slate-600 mb-2 block uppercase">
                Contact Number *
              </Label>
              <Input
                id="phone"
                name="phone"
                type="tel"
                placeholder="Enter contact number"
                required
                className="bg-white border-slate-200 text-slate-805 focus:border-blue-500 focus:ring-1 focus:ring-blue-500 h-11"
              />
            </div>

            {/* Email Address */}
            <div>
              <Label htmlFor="email" className="text-xs font-sans font-semibold text-slate-600 mb-2 block uppercase">
                Email Address
              </Label>
              <Input
                id="email"
                name="email"
                type="email"
                placeholder="Enter email address"
                className="bg-white border-slate-200 text-slate-805 focus:border-blue-500 focus:ring-1 focus:ring-blue-500 h-11"
              />
            </div>

            {/* Client Type */}
            <div>
              <Label htmlFor="clientType" className="text-xs font-sans font-semibold text-slate-600 mb-2 block uppercase">
                Entity Type *
              </Label>
              <Select name="clientType" required>
                <SelectTrigger className="bg-white border-slate-200 text-slate-805 focus:border-blue-500 focus:ring-1 focus:ring-blue-500 h-11">
                  <SelectValue placeholder="Select classification" />
                </SelectTrigger>
                <SelectContent className="bg-white border-slate-200 text-slate-805">
                  {clientTypeOptions.map((option) => (
                    <SelectItem key={option} value={option} className="hover:bg-slate-50">
                      {option}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>

            {/* Service Requirement */}
            <div>
              <Label className="text-xs font-sans font-semibold text-slate-600 mb-3 block uppercase">
                Services Required *
              </Label>
              <div className="space-y-3 bg-slate-50/50 p-4 rounded-lg border border-slate-100">
                {serviceOptions.map((service) => (
                  <div key={service} className="flex items-center gap-3">
                    <Checkbox
                      id={service}
                      checked={selectedServices.includes(service)}
                      onCheckedChange={() => handleServiceToggle(service)}
                      className="w-4.5 h-4.5 border-slate-350 data-[state=checked]:bg-blue-600 data-[state=checked]:text-white"
                    />
                    <label
                      htmlFor={service}
                      className="text-xs font-sans text-slate-650 cursor-pointer flex-1 select-none font-medium"
                    >
                      {service}
                    </label>
                  </div>
                ))}
              </div>
            </div>

            {/* Service Location */}
            <div>
              <Label htmlFor="location" className="text-xs font-sans font-semibold text-slate-600 mb-2 block uppercase">
                Service Location / City *
              </Label>
              <Input
                id="location"
                name="location"
                type="text"
                placeholder="Enter service location"
                required
                className="bg-white border-slate-200 text-slate-850 focus:border-blue-500 focus:ring-1 focus:ring-blue-500 h-11"
              />
            </div>

            {/* Requirement Details */}
            <div>
              <Label htmlFor="details" className="text-xs font-sans font-semibold text-slate-600 mb-2 block uppercase">
                Enquiry Details
              </Label>
              <Textarea
                id="details"
                name="details"
                placeholder="Describe your maintenance or service requirements..."
                className="bg-white border-slate-200 text-slate-850 focus:border-blue-500 focus:ring-1 focus:ring-blue-500 min-h-[120px] resize-none"
              />
            </div>

            {/* Urgency Level */}
            <div>
              <Label htmlFor="urgency" className="text-xs font-sans font-semibold text-slate-600 mb-2 block uppercase">
                Service Timeline Urgency
              </Label>
              <Select name="urgency">
                <SelectTrigger className="bg-white border-slate-200 text-slate-850 focus:border-blue-500 focus:ring-1 focus:ring-blue-500 h-11">
                  <SelectValue placeholder="Select urgency" />
                </SelectTrigger>
                <SelectContent className="bg-white border-slate-200 text-slate-850">
                  {urgencyOptions.map((option) => (
                    <SelectItem key={option} value={option}>
                      {option}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>

            {/* Consent Checkbox */}
            <div className="flex items-start gap-3 bg-blue-50/50 p-4 rounded-lg border border-blue-100">
              <Checkbox
                id="consent"
                name="consent"
                required
                className="w-4.5 h-4.5 mt-0.5 border-slate-350 data-[state=checked]:bg-blue-600 data-[state=checked]:text-white"
              />
              <label htmlFor="consent" className="text-xs text-slate-605 leading-relaxed cursor-pointer select-none font-medium">
                I agree to be contacted by SS Solutions regarding my enquiry *
              </label>
            </div>

            {/* Submit Button */}
            <Button
              type="submit"
              size="lg"
              className="w-full bg-blue-600 hover:bg-blue-700 text-white font-medium text-xs tracking-wider h-12 rounded-lg"
              disabled={isSubmitting}
            >
              {isSubmitting ? "SENDING REQUEST..." : "SUBMIT ENQUIRY"}
              <Send className="ml-2 h-3.5 w-3.5" />
            </Button>
          </form>
        </div>
      </div>
    </section>
  );
};
