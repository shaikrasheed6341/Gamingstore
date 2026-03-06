import { useMemo, useState } from "react";
import { Search } from "lucide-react";
import { GameCard } from "../components/GameCard";
import Navbar from "../components/Navbar";
import { gamesData } from "../Mockeddata/gamesData";
import Footer from "../components/Footer";

export default function Store() {
  const [searchTerm, setSearchTerm] = useState("");
  const [currentPage, setCurrentPage] = useState(1);

  const ITEMS_PER_PAGE = 12;



  const filteredGames = useMemo(() => {
    return gamesData.filter((game) => {
      return game.title.toLowerCase().includes(searchTerm.toLowerCase());
    });
  }, [searchTerm]);

  const totalPages = Math.ceil(filteredGames.length / ITEMS_PER_PAGE);
  const currentGames = filteredGames.slice((currentPage - 1) * ITEMS_PER_PAGE, currentPage * ITEMS_PER_PAGE);

  const handlePageChange = (page: number) => {
    setCurrentPage(page);
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <div className="min-h-screen text-white">
      <Navbar />

      <main>
        <section className="border-b border-white/10 pb-12 pt-32">
          <div className="section-shell">
            <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
              <div>
                <h1 className="brand-title text-4xl font-bold text-white md:text-6xl">Game Store</h1>
                <p className="mt-3 max-w-xl text-base text-slate-300 md:text-lg">
                  Search by title, filter categories, and browse a premium catalog designed for speed and clarity.
                </p>
              </div>

              <div className="grid w-full gap-4 md:w-auto md:min-w-[400px]">
                <div className="premium-panel relative rounded-2xl">
                  <Search className="absolute left-4 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
                  <input
                    type="text"
                    placeholder="Search games"
                    value={searchTerm}
                    onChange={(event) => {
                      setSearchTerm(event.target.value);
                      setCurrentPage(1);
                    }}
                    className="w-full rounded-2xl border-none bg-transparent py-3.5 pl-11 pr-4 text-sm font-medium text-white outline-none placeholder:text-slate-500"
                  />
                </div>
              </div>
            </div>
          </div>
        </section>

        <section className="py-12">
          <div className="section-shell">
            {currentGames.length > 0 ? (
              <>
                <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
                  {currentGames.map((game) => (
                    <GameCard key={game.id} game={game} />
                  ))}
                </div>

                {totalPages > 1 && (
                  <div className="mt-12 flex flex-wrap items-center justify-center gap-2">
                    <button
                      onClick={() => handlePageChange(currentPage - 1)}
                      disabled={currentPage === 1}
                      className="rounded-full border border-white/20 px-4 py-2 text-sm font-semibold text-white transition-colors hover:bg-white/10 disabled:cursor-not-allowed disabled:opacity-50"
                    >
                      Prev
                    </button>

                    {Array.from({ length: totalPages }).map((_, idx) => (
                      <button
                        key={idx}
                        onClick={() => handlePageChange(idx + 1)}
                        className={`h-9 w-9 rounded-full text-sm font-bold transition-colors ${currentPage === idx + 1 ? "bg-white text-slate-950" : "border border-white/20 text-white hover:bg-white/10"
                          }`}
                      >
                        {idx + 1}
                      </button>
                    ))}

                    <button
                      onClick={() => handlePageChange(currentPage + 1)}
                      disabled={currentPage === totalPages}
                      className="rounded-full border border-white/20 px-4 py-2 text-sm font-semibold text-white transition-colors hover:bg-white/10 disabled:cursor-not-allowed disabled:opacity-50"
                    >
                      Next
                    </button>
                  </div>
                )}
              </>
            ) : (
              <div className="premium-panel rounded-2xl p-12 text-center">
                <p className="brand-title text-2xl font-semibold text-white">No games found.</p>
                <p className="mt-2 text-sm text-slate-300">Try adjusting your search term or selecting a different category.</p>
              </div>
            )}
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
}