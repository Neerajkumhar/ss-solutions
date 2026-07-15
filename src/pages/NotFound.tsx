import { useLocation, Link } from "react-router-dom";
import { useEffect } from "react";
import { AlertCircle } from "lucide-react";
import { Button } from "@/components/ui/button";

const NotFound = () => {
  const location = useLocation();

  useEffect(() => {
    console.error("404 Error: User attempted to access non-existent route:", location.pathname);
  }, [location.pathname]);

  return (
    <div className="flex min-h-screen items-center justify-center bg-slate-50 relative overflow-hidden text-slate-800">
      {/* Soft background grid lines */}
      <div className="absolute inset-0 bg-[linear-gradient(rgba(15,23,42,0.01)_1px,transparent_1px),linear-gradient(90deg,rgba(15,23,42,0.01)_1px,transparent_1px)] bg-[size:40px_40px] opacity-100 pointer-events-none" />

      <div className="bg-white border border-slate-150 max-w-md w-full p-8 rounded-xl text-center shadow-sm relative z-10 mx-4">
        <div className="flex justify-center mb-6">
          <div className="w-16 h-16 rounded-full bg-blue-50 flex items-center justify-center text-blue-600 border border-blue-100">
            <AlertCircle className="w-8 h-8" />
          </div>
        </div>
        
        <h1 className="font-display text-3xl font-extrabold text-slate-900 mb-2">Page Not Found</h1>
        <p className="text-xs font-sans font-semibold text-slate-400 mb-6">Route: {location.pathname}</p>
        
        <p className="text-slate-500 text-sm leading-relaxed mb-8 font-medium">
          The page you are looking for does not exist or has been relocated. Please check the address or return to the main dashboard.
        </p>

        <Link to="/">
          <Button className="w-full bg-blue-600 hover:bg-blue-700 text-white font-sans font-semibold text-xs tracking-wider h-11 rounded-lg">
            Return to Home
          </Button>
        </Link>
      </div>
    </div>
  );
};

export default NotFound;
