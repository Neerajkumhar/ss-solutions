import { useState, useEffect } from "react";
import { Menu, X, Radio, Terminal } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Link, useLocation } from "react-router-dom";

const navLinks = [
  { to: "/", label: "Home Hub" },
  { to: "/services", label: "Services Console" },
  { to: "/about", label: "Operations" },
  { to: "/projects", label: "Projects Log" },
  { to: "/simulator", label: "3D Sandbox" },
  { to: "/contact", label: "Contact HQ" },
];

export const Navbar = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const location = useLocation();

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 30);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  // Lock/unlock body scroll when menu opens/closes
  useEffect(() => {
    if (isMobileMenuOpen) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "unset";
    }
    return () => {
      document.body.style.overflow = "unset";
    };
  }, [isMobileMenuOpen]);

  const closeMenu = () => setIsMobileMenuOpen(false);

  return (
    <>
      {/* Backdrop Overlay */}
      {isMobileMenuOpen && (
        <div
          className="fixed inset-0 bg-slate-950/70 backdrop-blur-md z-45 md:hidden animate-fade-in"
          onClick={closeMenu}
          aria-hidden="true"
        />
      )}

      <nav
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 border-b ${
          isScrolled
            ? "bg-slate-950/75 backdrop-blur-xl border-slate-800/80 shadow-[0_10px_30px_rgba(0,0,0,0.5)] py-3"
            : "bg-transparent border-transparent py-5"
        }`}
      >
        <div className="container mx-auto px-4 max-w-7xl">
          <div className="flex items-center justify-between">
            {/* Logo / Console HUD */}
            <Link to="/" className="flex items-center gap-3 group" onClick={closeMenu}>
              <div className="relative">
                <img
                  src="/sslogo.png"
                  className="w-9 h-9 object-contain group-hover:rotate-12 transition-transform duration-300 relative z-10"
                  alt="SS Solutions Logo"
                />
                <div className="absolute inset-0 bg-cyan-500/20 rounded-full blur-md group-hover:bg-cyan-500/40 transition-colors" />
              </div>
              <div className="flex flex-col">
                <span className="font-display text-lg md:text-xl font-bold tracking-tight text-gradient">
                  SS SOLUTIONS
                </span>
                <span className="text-[8px] font-mono text-cyan-400/70 tracking-widest -mt-1 flex items-center gap-1">
                  <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse" />
                  SYS ONLINE // V3.0
                </span>
              </div>
            </Link>

            {/* Desktop Navigation */}
            <div className="hidden lg:flex items-center gap-1.5 bg-slate-950/60 border border-slate-800/60 p-1.5 rounded-full backdrop-blur-sm">
              {navLinks.map((link) => {
                const isActive = location.pathname === link.to;
                return (
                  <Link
                    key={link.to}
                    to={link.to}
                    className={`px-4 py-1.5 rounded-full text-xs font-mono tracking-wider transition-all duration-300 ${
                      isActive
                        ? "bg-cyan-500/15 text-cyan-300 border border-cyan-500/30 shadow-[inset_0_1px_1px_rgba(6,182,212,0.1)] font-semibold"
                        : "text-slate-400 hover:text-slate-200 hover:bg-slate-900 border border-transparent"
                    }`}
                  >
                    {link.label}
                  </Link>
                );
              })}
            </div>

            {/* Right side CTA Button */}
            <div className="hidden lg:flex items-center gap-4">
              <Link to="/consultation">
                <Button
                  variant="hero"
                  size="sm"
                  className="bg-cyan-500/10 hover:bg-cyan-500/20 text-cyan-400 border border-cyan-500/30 hover:border-cyan-500 font-mono text-xs tracking-wider"
                >
                  <Terminal size={12} className="mr-1.5 animate-pulse" />
                  GET QUOTE
                </Button>
              </Link>
            </div>

            {/* Mobile Menu Button */}
            <button
              className="lg:hidden text-slate-300 p-2 border border-slate-800 bg-slate-900/50 rounded-lg hover:text-white"
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
              aria-label="Toggle menu"
            >
              {isMobileMenuOpen ? <X size={20} /> : <Menu size={20} />}
            </button>
          </div>
        </div>

        {/* Mobile Navigation Panel */}
        {isMobileMenuOpen && (
          <div className="lg:hidden fixed top-16 left-0 right-0 bg-slate-950/95 border-b border-slate-800 backdrop-blur-2xl p-6 z-50 animate-fade-in shadow-2xl">
            <div className="flex flex-col gap-3">
              <div className="text-[10px] font-mono text-slate-500 tracking-widest border-b border-slate-900 pb-2 mb-2">
                NAVIGATION MATRIX
              </div>
              {navLinks.map((link) => {
                const isActive = location.pathname === link.to;
                return (
                  <Link
                    key={link.to}
                    to={link.to}
                    onClick={closeMenu}
                    className={`py-3 px-4 rounded-lg font-mono text-sm tracking-wide flex items-center justify-between transition-all ${
                      isActive
                        ? "bg-cyan-500/10 text-cyan-300 border border-cyan-500/30 font-semibold"
                        : "text-slate-400 hover:text-slate-200 hover:bg-slate-900 border border-transparent"
                    }`}
                  >
                    <span>{link.label}</span>
                    <Radio size={14} className={isActive ? "text-cyan-400 animate-pulse" : "text-slate-700"} />
                  </Link>
                );
              })}
              
              <Link to="/consultation" onClick={closeMenu} className="w-full mt-4">
                <Button variant="glow" size="lg" className="w-full justify-center bg-cyan-500 hover:bg-cyan-600 text-slate-950 font-mono text-sm tracking-wider">
                  <Terminal size={14} className="mr-2" />
                  INITIALIZE QUOTE REQUEST
                </Button>
              </Link>
            </div>
          </div>
        )}
      </nav>
    </>
  );
};
