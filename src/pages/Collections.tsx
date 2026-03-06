import { useEffect, useMemo, useRef, useState } from "react";
import { Search, Filter, ChevronDown } from "lucide-react";
import { GameCard } from "../components/GameCard";
import Navbar from "../components/Navbar";
import { gamesData } from "../Mockeddata/gamesData";
import Footer from "../components/Footer";

export default function Collections() {
    const [searchTerm, setSearchTerm] = useState("");
    const [selectedCategory, setSelectedCategory] = useState("All");
    const [currentPage, setCurrentPage] = useState(1);
    const [isDropdownOpen, setIsDropdownOpen] = useState(false);
    const dropdownRef = useRef<HTMLDivElement>(null);

    useEffect(() => {
        function handleClickOutside(event: MouseEvent) {
            if (dropdownRef.current && !dropdownRef.current.contains(event.target as Node)) {
                setIsDropdownOpen(false);
            }
        }

        document.addEventListener("mousedown", handleClickOutside);
        return () => document.removeEventListener("mousedown", handleClickOutside);
    }, []);

    const ITEMS_PER_PAGE = 12;

    // For Collections, let's only show games with rating > 4.5
    const collectionsData = useMemo(() => gamesData.filter((game) => game.rating > 4.5), []);

    const categories = useMemo(() => {
        return ["All", ...new Set(collectionsData.map((game) => game.category || "Uncategorized"))];
    }, [collectionsData]);

    const filteredGames = useMemo(() => {
        return collectionsData.filter((game) => {
            const matchesSearch = game.title.toLowerCase().includes(searchTerm.toLowerCase());
            const matchesCategory = selectedCategory === "All" || (game.category || "Uncategorized") === selectedCategory;
            return matchesSearch && matchesCategory;
        });
    }, [searchTerm, selectedCategory, collectionsData]);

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
                                <h1 className="brand-title text-4xl font-bold text-white md:text-6xl">Collections</h1>
                                <p className="mt-3 max-w-xl text-base text-slate-300 md:text-lg">
                                    Explore our handpicked collections of the absolute best games on the platform.
                                </p>
                            </div>

                            <div className="grid w-full gap-4 md:w-auto md:min-w-[400px] md:grid-cols-[1fr_auto]">
                                <div className="premium-panel relative rounded-2xl">
                                    <Search className="absolute left-4 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
                                    <input
                                        type="text"
                                        placeholder="Search collections"
                                        value={searchTerm}
                                        onChange={(event) => {
                                            setSearchTerm(event.target.value);
                                            setCurrentPage(1);
                                        }}
                                        className="w-full rounded-2xl border-none bg-transparent py-3.5 pl-11 pr-4 text-sm font-medium text-white outline-none placeholder:text-slate-500"
                                    />
                                </div>

                                <div className="relative" ref={dropdownRef}>
                                    <button
                                        onClick={() => setIsDropdownOpen((v) => !v)}
                                        className="premium-panel flex min-w-[180px] items-center justify-between rounded-2xl px-4 py-3.5"
                                    >
                                        <div className="flex items-center gap-2">
                                            <Filter className="h-4 w-4 text-[#67d4ff]" />
                                            <span className="text-sm font-semibold text-white">{selectedCategory}</span>
                                        </div>
                                        <ChevronDown className={`h-4 w-4 text-slate-400 transition-transform ${isDropdownOpen ? "rotate-180" : ""}`} />
                                    </button>

                                    {isDropdownOpen && (
                                        <div className="premium-panel absolute left-0 top-full z-20 mt-2 max-h-64 w-full overflow-auto rounded-2xl p-1.5">
                                            {categories.map((cat) => (
                                                <button
                                                    key={cat}
                                                    onClick={() => {
                                                        setSelectedCategory(cat);
                                                        setCurrentPage(1);
                                                        setIsDropdownOpen(false);
                                                    }}
                                                    className={`w-full rounded-xl px-4 py-2.5 text-left text-sm font-semibold transition-colors ${selectedCategory === cat ? "bg-white/15 text-white" : "text-slate-300 hover:bg-white/8"
                                                        }`}
                                                >
                                                    {cat}
                                                </button>
                                            ))}
                                        </div>
                                    )}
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
                                <p className="brand-title text-2xl font-semibold text-white">No collections found.</p>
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
