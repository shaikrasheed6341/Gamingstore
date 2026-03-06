import Footer from "../components/Footer";
import { GameCard } from "../components/GameCard";
import Hero from "../components/Hero";
import Navbar from "../components/Navbar";
import { gamesData } from "../Mockeddata/gamesData";
import { Link } from "react-router-dom";
import Reviews from "@/components/Reviews";
export default function Homepage() {
  const topGames = gamesData.slice(0, 6);

  return (
    <div className="min-h-screen text-white">
      <Navbar />
      <main>
        <Hero />

        <section className="py-20">
          <div className="section-shell">
            <div className="mb-10 flex flex-wrap items-end justify-between gap-4">
              <div>
                <h2 className="brand-title text-4xl font-bold text-white md:text-5xl">Trending Right Now</h2>
                <p className="mt-3 text-base text-slate-300 md:text-lg">Top-rated picks from this week across every genre.</p>
              </div>
              <Link to="/store" className="rounded-full border border-white/20 px-5 py-2.5 text-sm font-bold text-white transition-colors hover:bg-white/10">
                View Full Catalog
              </Link>
            </div>

            <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
              {topGames.map((game) => (
                <GameCard key={game.id} game={game} />
              ))}
            </div>
          </div>
        </section>
      </main>
      <Reviews />
      <Footer />
    </div>
  );
}