import { useState } from "react";
import { Star, ShoppingCart, Calendar, X } from "lucide-react";
import type { Game } from "../Mockeddata/gamesData";

interface GameCardProps {
  game: Game;
}

export function GameCard({ game }: GameCardProps) {
  const [isModalOpen, setIsModalOpen] = useState(false);

  return (
    <>
      <article className="premium-panel group flex h-full flex-col overflow-hidden rounded-2xl transition-transform duration-300 hover:-translate-y-1">
        <button type="button" className="relative h-52 w-full overflow-hidden" onClick={() => setIsModalOpen(true)}>
          <img src={game.image} alt={game.title} className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105" />
          <div className="absolute inset-0 bg-gradient-to-t from-[#080b14] via-[#080b14]/10 to-transparent" />
          <div className="absolute left-3 top-3 rounded-full border border-white/20 bg-black/45 px-2 py-1 text-xs font-bold text-white">
            {game.category ?? "General"}
          </div>
          <div className="absolute right-3 top-3 flex items-center gap-1 rounded-full border border-white/20 bg-black/45 px-2 py-1 text-xs font-bold text-white">
            <Star className="h-3.5 w-3.5 fill-[#f1c889] text-[#f1c889]" />
            {game.rating.toFixed(1)}
          </div>
        </button>

        <div className="flex flex-1 flex-col p-5">
          <h3 className="brand-title line-clamp-1 text-xl font-semibold text-white">{game.title}</h3>
          <p className="mt-2 line-clamp-3 text-sm leading-relaxed text-slate-300">{game.description}</p>

          <div className="mt-5 flex items-center justify-between border-t border-white/10 pt-4">
            <div>
              <p className="text-xs uppercase tracking-wide text-slate-400">Starting at</p>
              <p className="brand-title text-2xl font-semibold text-white">${game.price.toFixed(2)}</p>
            </div>
            <button
              type="button"
              onClick={() => setIsModalOpen(true)}
              className="inline-flex items-center gap-2 rounded-full border border-white/20 px-4 py-2 text-sm font-bold text-white transition-colors hover:bg-white/10"
            >
              <ShoppingCart className="h-4 w-4" />
              Details
            </button>
          </div>
        </div>
      </article>

      {isModalOpen && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center p-4">
          <div className="absolute inset-0 bg-black/70 backdrop-blur-sm" onClick={() => setIsModalOpen(false)} />

          <div className="premium-panel relative z-10 grid w-full max-w-4xl overflow-hidden rounded-3xl lg:grid-cols-[1.05fr_0.95fr]">
            <img src={game.image} alt={game.title} className="h-64 w-full object-cover lg:h-full" />
            <div className="p-6 sm:p-8">
              <button
                type="button"
                onClick={() => setIsModalOpen(false)}
                className="absolute right-4 top-4 rounded-full border border-white/20 bg-black/40 p-2 text-white"
                aria-label="Close"
              >
                <X className="h-4 w-4" />
              </button>

              <h2 className="brand-title pr-10 text-3xl font-bold text-white">{game.title}</h2>
              <p className="mt-3 text-sm leading-relaxed text-slate-300">{game.description}</p>

              <div className="mt-5 flex flex-wrap gap-2">
                <span className="rounded-full border border-[#67d4ff]/35 bg-[#67d4ff]/15 px-3 py-1 text-xs font-semibold text-[#9de4ff]">
                  {game.category ?? "General"}
                </span>
                <span className="inline-flex items-center gap-1 rounded-full border border-white/20 bg-white/5 px-3 py-1 text-xs font-semibold text-slate-200">
                  <Star className="h-3 w-3 fill-[#f1c889] text-[#f1c889]" />
                  {game.rating.toFixed(1)} rating
                </span>
                <span className="inline-flex items-center gap-1 rounded-full border border-white/20 bg-white/5 px-3 py-1 text-xs font-semibold text-slate-200">
                  <Calendar className="h-3 w-3" />
                  {game.releaseDate}
                </span>
              </div>

              <div className="mt-8 flex items-end justify-between border-t border-white/10 pt-6">
                <div>
                  <p className="text-xs uppercase tracking-wide text-slate-400">Standard Edition</p>
                  <p className="brand-title text-3xl font-semibold text-white">${game.price.toFixed(2)}</p>
                </div>
                <button className="inline-flex items-center gap-2 rounded-full bg-white px-5 py-2.5 text-sm font-extrabold text-slate-950 transition-colors hover:bg-[#f1c889]">
                  <ShoppingCart className="h-4 w-4" />
                  Add to Cart
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </>
  );
}