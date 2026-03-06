import { Star } from "lucide-react";

const reviews = [
  {
    id: 1,
    name: "Alex Mercer",
    role: "Pro Gamer",
    image: "https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?auto=format&fit=crop&w=150&q=80",
    content: "NEXUS made game discovery feel effortless. The layout is clean, the filters are fast, and every section feels intentionally designed.",
    rating: 5,
  },
  {
    id: 2,
    name: "Sarah Chen",
    role: "Twitch Streamer",
    image: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&w=150&q=80",
    content: "The store experience finally matches the quality of the games. Smooth browsing, clear pricing, and premium polish across every screen.",
    rating: 5,
  },
  {
    id: 3,
    name: "Marcus Johnson",
    role: "Indie Developer",
    image: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=150&q=80",
    content: "I can find titles quickly and trust what I buy. The new interface feels modern without becoming noisy.",
    rating: 4,
  },
];

export default function Reviews() {
  return (
    <section className="relative py-24">
      <div className="section-shell">
        <div className="mb-14 text-center">
          <h2 className="brand-title text-4xl font-bold text-white md:text-5xl">Player Impressions</h2>
          <p className="mx-auto mt-3 max-w-2xl text-base text-slate-300 md:text-lg">
            Feedback from players who use NEXUS daily to discover and buy their next favorite game.
          </p>
        </div>

        <div className="grid gap-6 md:grid-cols-3">
          {reviews.map((review) => (
            <article key={review.id} className="premium-panel rounded-2xl p-6">
              <div className="mb-4 flex gap-1">
                {Array.from({ length: 5 }).map((_, index) => (
                  <Star
                    key={index}
                    className={`h-4 w-4 ${index < review.rating ? "fill-[#f1c889] text-[#f1c889]" : "text-slate-700"}`}
                  />
                ))}
              </div>

              <p className="min-h-[95px] text-sm leading-relaxed text-slate-300">"{review.content}"</p>

              <div className="mt-6 flex items-center gap-3 border-t border-white/10 pt-4">
                <img src={review.image} alt={review.name} className="h-11 w-11 rounded-full border border-white/20 object-cover" />
                <div>
                  <p className="text-sm font-bold text-white">{review.name}</p>
                  <p className="text-xs font-semibold uppercase tracking-wide text-[#67d4ff]">{review.role}</p>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}