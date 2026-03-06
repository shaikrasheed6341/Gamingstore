import { Gamepad2, Shield, Zap, Twitter, Github } from "lucide-react";
import { Link } from "react-router-dom";

export default function Footer() {
  return (
    <footer className="mt-12 border-t border-white/10 bg-[#060a13] py-16 text-slate-400">
      <div className="section-shell">
        <div className="mb-10 grid gap-4 md:grid-cols-3">
          <div className="premium-panel flex items-center gap-3 rounded-2xl p-4">
            <div className="rounded-lg bg-[#67d4ff]/20 p-2">
              <Zap className="h-4 w-4 text-[#67d4ff]" />
            </div>
            <div>
              <p className="text-sm font-bold text-white">Instant delivery</p>
              <p className="text-xs text-slate-300">Keys sent the moment payment is confirmed.</p>
            </div>
          </div>

          <div className="premium-panel flex items-center gap-3 rounded-2xl p-4">
            <div className="rounded-lg bg-[#f1c889]/20 p-2">
              <Shield className="h-4 w-4 text-[#f1c889]" />
            </div>
            <div>
              <p className="text-sm font-bold text-white">Protected checkout</p>
              <p className="text-xs text-slate-300">Trusted payment and account safeguards.</p>
            </div>
          </div>

          <div className="premium-panel flex items-center gap-3 rounded-2xl p-4">
            <div className="rounded-lg bg-[#f888b0]/20 p-2">
              <Gamepad2 className="h-4 w-4 text-[#f888b0]" />
            </div>
            <div>
              <p className="text-sm font-bold text-white">Curated catalog</p>
              <p className="text-xs text-slate-300">Popular titles and hidden gems in one place.</p>
            </div>
          </div>
        </div>

        <div className="grid gap-10 border-t border-white/10 pt-10 md:grid-cols-[1.2fr_1fr_1fr]">
          <div>
            <p className="brand-title text-3xl font-semibold text-white">NEXUS</p>
            <p className="mt-3 max-w-sm text-sm leading-relaxed text-slate-300">
              Built for gamers who care about quality, speed, and a store that feels good to use every day.
            </p>
            <div className="mt-5 flex items-center gap-3">
              <a href="https://x.com/shaikrasheed634" target="_blank" rel="noopener noreferrer" className="rounded-full border border-white/20 p-2.5 text-slate-300 transition-colors hover:bg-white/10 hover:text-white">
                <Twitter className="h-4 w-4" />
              </a>
              <a href="https://github.com/shaikrasheed6341" target="_blank" rel="noopener noreferrer" className="rounded-full  border border-white/20 p-2.5 text-slate-300 transition-colors hover:bg-white/10 hover:text-white">
                <Github className="h-4 w-4" />
              </a>
            </div>
          </div>

          <div>
            <p className="text-sm font-bold uppercase tracking-[0.18em] text-slate-200">Store</p>
            <ul className="mt-4 space-y-2 text-sm">
              <li><Link to="/store" className="transition-colors hover:text-white">Browse Games</Link></li>
              <li><Link to="/collections" className="transition-colors hover:text-white">Collections</Link></li>
              <li><Link to="/deals" className="transition-colors hover:text-white">Weekly Deals</Link></li>
            </ul>
          </div>

          <div>
            <p className="text-sm font-bold uppercase tracking-[0.18em] text-slate-200">Company</p>
            <ul className="mt-4 space-y-2 text-sm">
              <li><Link to="/contact" className="transition-colors hover:text-white">Contact</Link></li>
              <li><Link to="#" className="transition-colors hover:text-white">Support</Link></li>
              <li><Link to="#" className="transition-colors hover:text-white">Privacy</Link></li>
            </ul>
          </div>
        </div>

        <div className="mt-10 border-t border-white/10 pt-5 text-xs text-slate-400">
          <p>&copy; {new Date().getFullYear()} NEXUS Gaming. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
}