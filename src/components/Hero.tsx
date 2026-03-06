import { Link } from "react-router-dom";
import { ArrowRight, Sparkles, Trophy, ShieldCheck } from "lucide-react";

const metrics = [
  { label: "Curated Releases", value: "18K+" },
  { label: "Player Satisfaction", value: "4.9/5" },
  { label: "Secure Orders", value: "99.98%" },
];

export default function Hero() {
  return (
    <section className="relative overflow-hidden border-b border-white/10 pb-24 pt-36 text-white">
      <div className="premium-grid absolute inset-0" />
      <div className="pointer-events-none absolute -left-28 top-14 h-72 w-72 rounded-full bg-[#67d4ff]/20 blur-[90px]" />
      <div className="pointer-events-none absolute -right-20 top-24 h-80 w-80 rounded-full bg-[#f888b0]/20 blur-[90px]" />

      <div className="section-shell relative z-10">
        <div className="grid items-center gap-14 lg:grid-cols-[1.2fr_0.8fr]">
          <div>
            <div className="mb-7 inline-flex items-center gap-2 rounded-full border border-[#f1c889]/45 bg-[#f1c889]/15 px-4 py-2 text-sm font-bold text-[#f6deb5]">
              <Sparkles className="h-4 w-4" />
              Editor's pick season is live
            </div>

            <h1 className="brand-title max-w-3xl text-5xl font-bold leading-tight text-white md:text-7xl">
              Premium gaming store,
              <span className="bg-gradient-to-r from-[#67d4ff] via-[#f1c889] to-[#f888b0] bg-clip-text text-transparent"> designed for players.</span>
            </h1>

            <p className="mt-6 max-w-2xl text-lg leading-relaxed text-slate-300 md:text-xl">
              Discover standout titles, handpicked collections, and smooth checkout with instant delivery. Every screen is crafted to feel fast, clear, and high-end.
            </p>

            <div className="mt-9 flex flex-wrap items-center gap-4">
              <Link
                to="/store"
                className="inline-flex items-center gap-2 rounded-full border-1 border-gray-100 px-7 py-3 text-sm font-extrabold uppercase tracking-wide text-slate-950 transition-transform hover:-translate-y-0.5"
              >
                Explore Store
                <ArrowRight className="h-4 w-4" />
              </Link>
              <Link
                to="/store"
                className="inline-flex items-center gap-2 rounded-full border border-white/25 px-7 py-3 text-sm font-bold text-slate-100 transition-colors hover:bg-white/10"
              >
                View Deals
              </Link>
            </div>
          </div>

          <div className="premium-panel rounded-3xl p-6 sm:p-7">
            <div className="mb-6 flex items-center justify-between">
              <span className="text-sm font-semibold uppercase tracking-[0.2em] text-slate-300">Nexus Elite</span>
              <span className="rounded-full border border-[#67d4ff]/45 bg-[#67d4ff]/20 px-3 py-1 text-xs font-bold text-[#9de4ff]">Live</span>
            </div>

            <div className="space-y-4">
              <div className="rounded-2xl border border-white/10 bg-white/[0.03] p-4">
                <div className="mb-2 flex items-center gap-2 text-sm font-semibold text-white">
                  <Trophy className="h-4 w-4 text-[#f1c889]" />
                  Personal recommendations
                </div>
                <p className="text-sm text-slate-300">Collections tuned to your play history and genre preference.</p>
              </div>

              <div className="rounded-2xl border border-white/10 bg-white/[0.03] p-4">
                <div className="mb-2 flex items-center gap-2 text-sm font-semibold text-white">
                  <ShieldCheck className="h-4 w-4 text-[#67d4ff]" />
                  Trusted checkout
                </div>
                <p className="text-sm text-slate-300">Fraud protection, verified keys, and immediate digital delivery.</p>
              </div>
            </div>

            <div className="mt-7 grid grid-cols-3 gap-3">
              {metrics.map((metric) => (
                <div key={metric.label} className="rounded-xl border border-white/10 bg-white/[0.03] p-3 text-center">
                  <p className="brand-title text-xl font-semibold text-white">{metric.value}</p>
                  <p className="mt-1 text-[11px] uppercase tracking-wider text-slate-400">{metric.label}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}