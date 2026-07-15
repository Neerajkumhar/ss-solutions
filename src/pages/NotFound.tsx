import { useLocation, Link } from "react-router-dom";
import { useEffect } from "react";
import { ShieldAlert, Terminal } from "lucide-react";
import { Button } from "@/components/ui/button";

const NotFound = () => {
  const location = useLocation();

  useEffect(() => {
    console.error("404 Error: User attempted to access non-existent route:", location.pathname);
  }, [location.pathname]);

  return (
    <div className="flex min-h-screen items-center justify-center bg-background relative overflow-hidden">
      {/* Background Matrix Grid */}
      <div className="absolute inset-0 bg-[linear-gradient(rgba(255,255,255,0.002)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.002)_1px,transparent_1px)] bg-[size:40px_40px] opacity-40 pointer-events-none" />
      <div className="absolute inset-0 scanline opacity-10 pointer-events-none" />

      <div className="hud-box max-w-md w-full bg-slate-950/80 border border-slate-800 p-8 rounded-xl text-center relative z-10 mx-4">
        <div className="flex justify-center mb-6">
          <div className="w-16 h-16 rounded-full bg-rose-500/10 flex items-center justify-center text-rose-500 border border-rose-500/20 glow-rose">
            <ShieldAlert className="w-9 h-9" />
          </div>
        </div>
        
        <h1 className="font-display text-4xl font-extrabold text-white mb-2">404 // DIVERGENCE</h1>
        <p className="text-xs font-mono text-rose-400 mb-6">ROUTE: {location.pathname.toUpperCase()} NOT DETECTED</p>
        
        <p className="text-slate-400 text-sm leading-relaxed mb-8">
          The requested routing segment is not indexed in the facility network map. Verify configuration parameters and retry payload submission.
        </p>

        <Link to="/">
          <Button className="w-full bg-cyan-500 hover:bg-cyan-600 text-slate-950 font-mono text-xs tracking-wider h-11">
            <Terminal className="mr-2 h-4 w-4" />
            RETURN TO ROOT CONSOLE
          </Button>
        </Link>
      </div>
    </div>
  );
};

export default NotFound;
