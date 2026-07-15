import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { Helmet } from "react-helmet-async";
import { 
  Zap, 
  Droplets, 
  ShieldCheck, 
  Server, 
  FileText, 
  Hammer, 
  Sparkles, 
  Settings,
  Clock
} from "lucide-react";
import { Interactive3DCard } from "@/components/ui/Interactive3DCard";
import { Button } from "@/components/ui/button";
import { useNavigate } from "react-router-dom";

const services = [
  {
    id: "electrical",
    icon: Zap,
    name: "Electrical Maintenance Services",
    tagline: "High-voltage distribution, load calibration, & panel diagnostics",
    description:
      "Residential, commercial, and industrial electrical installations, repair, and preventive maintenance. Specialized in HT/LT panels, UPS systems, solar array connections, and insulation resistance checks.",
    specs: ["HT/LT Panel Maintenance", "Thermal Distribution Audits", "Insulation & Grounding Tests", "Automatic Backup Source Setup"]
  },
  {
    id: "plumbing",
    icon: Droplets,
    name: "Hydraulics & Plumbing Services",
    tagline: "High-pressure pump engineering, drainage flow, & reserve storage",
    description:
      "Complete plumbing engineering. Heavy-duty water pump installations, pipe cleaning, backflow preventers installation, boiler systems setup, and industrial drainage maintenance.",
    specs: ["Boiler System Assembly", "Pressure Valve Calibrations", "Pipe Leaks Scanning", "Drainage Flow Maintenance"]
  },
  {
    id: "security",
    icon: ShieldCheck,
    name: "Security & Guard Logistics",
    tagline: "Integrated surveillance, access control, & physical guards",
    description:
      "Trained physical security personnel, digital surveillance deployment, and site safety management. Real-time logging, perimeter laser setups, visitor console verification, and access point checks.",
    specs: ["CCTV Video Matrix Setup", "Laser Security Intrusion Sync", "Biometric Access Control", "Response Standby Matrix"]
  },
  {
    id: "it",
    icon: Server,
    name: "IT Infrastructure Solutions",
    tagline: "Structured fiber optic routing, server rack arrays, & network switches",
    description:
      "Design, deployment, and optimization of IT infrastructure. Structured CAT6/Fiber optic cabling, server rack assembly, smart CCTV network nodes routing, and local network switches installation.",
    specs: ["Fiber Splicing & DB Checks", "Redundant Router Setup", "NAS Storage Integration", "Data Rack Cabling Setup"]
  },
  {
    id: "tender",
    icon: WorkOrderIcon, // Map to FileText
    name: "Work Order & Tender Execution",
    tagline: "Private & government contract fulfillment under strict compliance",
    description:
      "End-to-end management and execution of government and corporate tenders. Comprehensive manpower procurement, raw material logistics, safety compliance, and regulatory reports submission.",
    specs: ["Govt Tender Bid Compliance", "Civil Infrastructure Support", "Manpower Procurement Logs", "Audit Certification Sync"]
  },
  {
    id: "carpentry",
    icon: Hammer,
    name: "Structural Carpentry Services",
    tagline: "Custom furniture assembly, framing repairs, & timber acoustics",
    description:
      "Heavy-duty commercial carpentry services. Floor framing repairs, acoustics wood paneling, partition wall installation, custom furniture assembly, and door lock hardware installation.",
    specs: ["Drywall Framing Repairs", "Acoustic Wall Assembly", "Hardware Safety Fittings", "Furniture Refitting Logs"]
  },
  {
    id: "housekeeping",
    icon: Sparkles,
    name: "Sanitization & Housekeeping Services",
    tagline: "Cleanroom sanitization, high-impact industrial pressure sweeps",
    description:
      "Comprehensive housekeeping and sanitization solutions. Deep cleaning, facility disinfection, post-construction cleanup, cleanroom micro-dust filtration, and garbage disposal management.",
    specs: ["Cleanroom Sanitization Cycles", "High-Impact Pressure Sweeps", "Eco-Chemical Descaling", "Facility Waste Sorting"]
  }
];

function WorkOrderIcon(props: React.SVGProps<SVGSVGElement>) {
  return <FileText {...props} />;
}

export const Services = () => {
  const navigate = useNavigate();

  return (
    <>
      <Helmet>
        <title>Services | SS Solutions</title>
        <meta
          name="description"
          content="Explore SS Solutions' Electrical, Plumbing, Security, IT, Housekeeping and Carpentry divisions."
        />
      </Helmet>

      <div className="min-h-screen bg-white text-slate-900">
        <Navbar />

        <main className="pt-28 pb-20">
          <div className="container mx-auto px-4 max-w-7xl">
            
            {/* Header section */}
            <div className="border-b border-slate-100 pb-10 mb-12">
              <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full border border-slate-200 bg-slate-50 mb-6">
                <Settings className="w-3.5 h-3.5 text-blue-600" />
                <span className="text-[10px] font-sans text-slate-605 font-bold uppercase tracking-wider">
                  Operational Divisions
                </span>
              </div>
              <h1 className="font-display text-4xl md:text-5xl lg:text-6xl font-bold mb-4 text-slate-900 leading-tight">
                Our Services Console
              </h1>
              <p className="text-slate-500 text-sm md:text-base max-w-3xl leading-relaxed">
                Review operational specifications and discover how our certified engineers, dispatchers, and project managers support commercial and public sector facility requirements.
              </p>
            </div>

            {/* Services Grid */}
            <div className="grid md:grid-cols-2 gap-8 items-stretch">
              {services.map((service) => {
                return (
                  <Interactive3DCard key={service.id}>
                    <div className="relative border border-slate-150 bg-white p-6 rounded-xl h-full flex flex-col justify-between hover:border-blue-300 hover:shadow-md transition-all duration-300">
                      <div>
                        <div className="flex justify-between items-start mb-6">
                          <div className="w-11 h-11 rounded bg-blue-50 flex items-center justify-center text-blue-600 border border-blue-100">
                            <service.icon className="w-6 h-6" />
                          </div>
                        </div>

                        <h2 className="font-display text-2xl font-bold text-slate-900 mb-1.5">{service.name}</h2>
                        <p className="text-xs font-sans font-semibold text-blue-600 mb-4">{service.tagline}</p>
                        
                        <p className="text-slate-500 text-xs leading-relaxed mb-6">
                          {service.description}
                        </p>

                        {/* Specs Grid */}
                        <div className="border-t border-slate-100 pt-4 mb-6">
                          <div className="text-[10px] font-sans text-slate-450 font-bold tracking-wide mb-2.5 uppercase">SYSTEM SCOPE DETAILS:</div>
                          <div className="grid grid-cols-2 gap-2 text-[10px] text-slate-600 font-medium">
                            {service.specs.map((spec) => (
                              <div key={spec} className="flex items-center gap-1.5">
                                <span className="w-1.5 h-1.5 rounded-full bg-blue-500" />
                                <span>{spec}</span>
                              </div>
                            ))}
                          </div>
                        </div>
                      </div>

                      {/* Clean dispatcher information */}
                      <div className="border-t border-slate-100 pt-4 mt-auto">
                        <div className="mt-4 flex justify-between items-center pt-2">
                          <div className="flex items-center gap-1.5 text-[9px] font-sans font-semibold text-slate-500">
                            <Clock className="w-3.5 h-3.5 text-slate-500" />
                            Average dispatch ready timeline: ~12 min
                          </div>
                          <Button 
                            onClick={() => navigate("/consultation")}
                            className="bg-blue-600 hover:bg-blue-700 text-white text-xs h-9 px-4 font-semibold rounded-lg"
                          >
                            Request Dispatch
                          </Button>
                        </div>
                      </div>

                    </div>
                  </Interactive3DCard>
                );
              })}
            </div>

          </div>
        </main>

        <Footer />
      </div>
    </>
  );
};

export default Services;
