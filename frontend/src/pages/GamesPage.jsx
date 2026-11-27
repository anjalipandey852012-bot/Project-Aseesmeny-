import { useEffect, useMemo, useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import { Search, Flame, TrendingUp, Gamepad2, RotateCcw } from 'lucide-react';
import GameCard from '../components/GameCard';
import PlayModal from '../components/PlayModal';
import { GAME_CATEGORIES } from '../data/sampleData';
import { fetchGames } from '../services/api';

export default function GamesPage() {
  const [searchParams, setSearchParams] = useSearchParams();
  const initialCategory = searchParams.get('category') || 'All';

  const [games, setGames] = useState([]);
  const [loading, setLoading] = useState(true);
  const [selectedCategory, setSelectedCategory] = useState(
    GAME_CATEGORIES.includes(initialCategory) ? initialCategory : 'All'
  );
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedGame, setSelectedGame] = useState(null);

  useEffect(() => {
    const paramCat = searchParams.get('category');
    if (paramCat && GAME_CATEGORIES.includes(paramCat)) {
      setSelectedCategory(paramCat);
    }
  }, [searchParams]);

  useEffect(() => {
    setLoading(true);
    fetchGames()
      .then((res) => setGames(res.data))
      .finally(() => setLoading(false));
  }, []);

  const handleCategoryChange = (category) => {
    setSelectedCategory(category);
    if (category === 'All') {
      searchParams.delete('category');
    } else {
      searchParams.set('category', category);
    }
    setSearchParams(searchParams, { replace: true });
  };

  const filteredGames = useMemo(() => {
    return games.filter((game) => {
      const matchesCategory = selectedCategory === 'All' || game.category === selectedCategory;
      const q = searchQuery.trim().toLowerCase();
      const matchesQuery =
        !q ||
        game.title.toLowerCase().includes(q) ||
        game.category.toLowerCase().includes(q) ||
        game.description.toLowerCase().includes(q);
      return matchesCategory && matchesQuery;
    });
  }, [games, selectedCategory, searchQuery]);

  const trendingGames = useMemo(() => games.filter((g) => g.trending), [games]);
  const popularGames = useMemo(() => games.filter((g) => g.popular).slice(0, 3), [games]);

  return (
    <div className="py-12 sm:py-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-14">
        {/* Header & Controls */}
        <div className="space-y-6">
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
            <div>
              <span className="inline-flex items-center gap-2 text-xs font-mono uppercase tracking-[0.2em] text-[#38D9FF]">
                <Gamepad2 className="w-4 h-4" />
                ANJAVASH Game Vault
              </span>
              <h1 className="font-display text-3xl sm:text-5xl font-black uppercase text-white mt-2">
                Explore <span className="neon-text-gradient">All Games</span>
              </h1>
              <p className="text-[#A4ACC4] mt-2 max-w-2xl">
                Filter across six competitive genres, jump into trending ranked titles, or launch a
                custom arena lobby instantly.
              </p>
            </div>

            {/* Search Input */}
            <div className="relative w-full lg:w-80">
              <Search className="w-4 h-4 text-[#38D9FF] absolute left-4 top-1/2 -translate-y-1/2" />
              <input
                type="search"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search games or genres..."
                aria-label="Search games"
                className="w-full rounded-xl bg-[#11111F] border border-[#9B5CFF]/30 pl-11 pr-4 py-3 text-sm text-white placeholder-[#A4ACC4]/60 focus:outline-none focus:border-[#38D9FF] transition-colors"
              />
            </div>
          </div>

          {/* Category Filter Chips */}
          <div className="flex flex-wrap items-center gap-2.5">
            {GAME_CATEGORIES.map((category) => (
              <button
                key={category}
                type="button"
                onClick={() => handleCategoryChange(category)}
                className={`px-4 py-2 rounded-xl font-display text-xs uppercase tracking-wider transition-all ${
                  selectedCategory === category
                    ? 'bg-gradient-to-r from-[#9B5CFF] to-[#38D9FF] text-white shadow-[0_0_20px_rgba(155,92,255,0.45)]'
                    : 'bg-[#11111F] border border-white/10 text-[#A4ACC4] hover:text-white hover:border-[#38D9FF]/40'
                }`}
              >
                {category}
              </button>
            ))}
          </div>
        </div>

        {/* Catalogue Grid */}
        <section>
          <div className="flex items-center justify-between mb-6">
            <h2 className="font-display text-xl font-bold uppercase text-white">
              {selectedCategory === 'All' ? 'All Arena Titles' : selectedCategory}{' '}
              <span className="text-sm font-mono text-[#38D9FF] ml-2">
                ({filteredGames.length})
              </span>
            </h2>
          </div>

          {loading ? (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {[1, 2, 3].map((idx) => (
                <div key={idx} className="glass-card rounded-2xl h-80 animate-pulse" />
              ))}
            </div>
          ) : filteredGames.length === 0 ? (
            <div className="glass-card rounded-2xl p-12 text-center space-y-4">
              <p className="font-display text-lg text-white">
                No games matched &ldquo;{searchQuery}&rdquo; in {selectedCategory}.
              </p>
              <button
                type="button"
                onClick={() => {
                  setSearchQuery('');
                  handleCategoryChange('All');
                }}
                className="btn-cyber-outline"
              >
                <RotateCcw className="w-4 h-4" />
                Reset Filters
              </button>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {filteredGames.map((game) => (
                <GameCard key={game.id} game={game} onPlay={setSelectedGame} />
              ))}
            </div>
          )}
        </section>

        {/* Trending Games Section */}
        <section className="pt-6 border-t border-white/10">
          <div className="flex items-center gap-2.5 mb-6">
            <Flame className="w-5 h-5 text-[#9B5CFF]" />
            <h2 className="font-display text-2xl font-extrabold uppercase text-white">
              Trending <span className="text-[#9B5CFF]">Games</span>
            </h2>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-5">
            {trendingGames.map((game) => (
              <div
                key={`trend-${game.id}`}
                className="glass-card-hover rounded-2xl p-4 flex flex-col justify-between gap-3"
              >
                <div className="relative h-36 rounded-xl overflow-hidden">
                  <img
                    src={game.image}
                    alt={game.title}
                    className="w-full h-full object-cover"
                    loading="lazy"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#080812] via-transparent to-transparent" />
                  <span className="absolute bottom-2 left-2.5 text-[10px] font-mono uppercase px-2 py-0.5 rounded bg-[#9B5CFF]/40 text-white">
                    {game.category}
                  </span>
                </div>
                <div>
                  <h3 className="font-display text-sm font-bold text-white">{game.title}</h3>
                  <p className="text-xs text-[#A4ACC4] mt-1">{game.players} active players</p>
                </div>
                <button
                  type="button"
                  onClick={() => setSelectedGame(game)}
                  className="w-full py-2 rounded-xl bg-[#16162A] border border-[#38D9FF]/35 text-xs font-display uppercase tracking-wider text-[#38D9FF] hover:bg-[#38D9FF] hover:text-[#080812] transition-all"
                >
                  Play Now
                </button>
              </div>
            ))}
          </div>
        </section>

        {/* Popular Games Section */}
        <section className="pt-6 border-t border-white/10">
          <div className="flex items-center gap-2.5 mb-6">
            <TrendingUp className="w-5 h-5 text-[#38D9FF]" />
            <h2 className="font-display text-2xl font-extrabold uppercase text-white">
              Popular <span className="text-[#38D9FF]">Champions Choice</span>
            </h2>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {popularGames.map((game) => (
              <GameCard key={`pop-${game.id}`} game={game} onPlay={setSelectedGame} />
            ))}
          </div>
        </section>
      </div>

      <PlayModal game={selectedGame} onClose={() => setSelectedGame(null)} />
    </div>
  );
}
