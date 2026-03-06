import { Link } from "react-router-dom";
import { Gamepad2, Menu, X } from "lucide-react";
import { useState } from "react";

const navLinks = [
  { label: "Home", to: "/" },
  { label: "Store", to: "/store" },
  {label:"Collections",to:"/collections"},
  { label: "Contact", to: "/contact" },
];

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <nav className="fixed inset-x-0 top-0 z-50 border-b border-white/10 bg-[#070c16]/75 backdrop-blur-xl">
      <div className="section-shell">
        <div className="flex h-20 items-center justify-between">
          <Link to="/" className="flex items-center gap-3">
            <div className="rounded-xl border border-white/15 bg-white/10 p-2.5 shadow-lg shadow-black/30">
              <Gamepad2 className="h-5 w-5 text-[#f1c889]" />
            </div>
            <span className="brand-title text-2xl font-semibold text-white">NEXUS</span>
          </Link>

          <div className="hidden items-center gap-7 md:flex">
            {navLinks.map((item) => (
              <Link
                key={item.label}
                to={item.to}
                className="text-sm font-semibold tracking-wide text-slate-300 transition-colors hover:text-white"
              >
                {item.label}
              </Link>
            ))}
          </div>



          <button onClick={() => setIsOpen((v) => !v)} className="rounded-lg p-2 text-slate-300 md:hidden" aria-label="Toggle menu">
            {isOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
          </button>
        </div>
      </div>

      {isOpen && (
        <div className="border-t border-white/10 bg-[#0a1222] md:hidden">
          <div className="section-shell py-5">
            <div className="flex flex-col gap-4">
              {navLinks.map((item) => (
                <Link key={item.label} to={item.to} className="text-sm font-semibold text-slate-200" onClick={() => setIsOpen(false)}>
                  {item.label}
                </Link>
              ))}
            </div>
          </div>
        </div>
      )}
    </nav>
  );
}