"use client";

import { useState, useEffect, useCallback } from "react";
import { 
  Search, Moon, Sun, Zap, Shield, Heart, 
  Activity, Ruler, Weight, Info, AlertCircle, 
  Loader2, Sparkles 
} from "lucide-react";

// Professional color palette for Pokémon types
const typeColors = {
  normal: "#A8A77A", fire: "#EE8130", water: "#6390F0", electric: "#F7D02C",
  grass: "#7AC74C", ice: "#96D9D6", fighting: "#C22E28", poison: "#A33EA1",
  ground: "#E2BF65", flying: "#A98FF3", psychic: "#F95587", bug: "#A6B91A",
  rock: "#B6A136", ghost: "#735797", dragon: "#6F35FC", dark: "#705746",
  steel: "#B7B7CE", fairy: "#D685AD",
};

const getThemeColor = (type) => typeColors[type] || "#64748b";

export default function PokeSearcher() {
  const [search, setSearch] = useState("");
  const [pokemon, setPokemon] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const [theme, setTheme] = useState("dark");
  const [hasSearched, setHasSearched] = useState(false);

  useEffect(() => {
    document.documentElement.setAttribute("data-theme", theme);
  }, [theme]);

  const toggleTheme = () => setTheme(prev => (prev === "dark" ? "light" : "dark"));

  const fetchPokemon = useCallback(async (query) => {
    const sanitizedQuery = query?.trim().toLowerCase();
    if (!sanitizedQuery) return;

    setLoading(true);
    setError(null);
    setPokemon(null); 
    setHasSearched(true);

    try {
      const response = await fetch(`https://pokeapi.co/api/v2/pokemon/${sanitizedQuery}`);
      if (!response.ok) {
        if (response.status === 404) throw new Error(`Species "${query}" not found.`);
        throw new Error("Network connection error.");
      }
      const data = await response.json();
      await new Promise(resolve => setTimeout(resolve, 800));
      setPokemon(data);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  }, []);

  const handleSubmit = (e) => {
    e.preventDefault();
    fetchPokemon(search);
  };

  const StatNode = ({ label, value, color, icon: Icon }) => (
    <div className="flex flex-col items-center justify-center p-6 rounded-[32px] bg-black/5 dark:bg-white/5 border border-white/5 shadow-sm transition-all hover:bg-white/10 group overflow-hidden">
      <div className="p-3 bg-white/5 rounded-xl mb-4 text-muted group-hover:scale-110 transition-transform" style={{ color }}>
        {Icon && <Icon size={20} />}
      </div>
      <span className="text-[9px] font-black uppercase tracking-[0.3em] opacity-40 mb-2 truncate text-center w-full">{label}</span>
      <span className="text-3xl font-black tabular-nums tracking-tighter" style={{ color }}>{value}</span>
    </div>
  );

  return (
    <div className="min-h-screen flex flex-col items-center py-12 md:py-20 px-6 transition-colors duration-500 overflow-x-hidden">
      {/* Background Decoration */}
      <div className="fixed inset-0 pointer-events-none -z-10 overflow-hidden">
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-screen h-screen bg-gradient-radial from-red-500/5 to-transparent blur-[120px]" />
      </div>

      <div className="w-full max-w-6xl flex flex-col items-center">
        
        {/* Header */}
        <header className="w-full flex justify-between items-center mb-16 px-2">
          <div className="flex items-center gap-4">
            <div className="w-10 h-10 bg-red-500 rounded-full flex items-center justify-center shadow-lg shadow-red-500/40">
              <div className="w-5 h-0.5 bg-black rounded-full" />
            </div>
            <h1 className="text-2xl font-black tracking-tighter">POKEDEX</h1>
          </div>
          <button onClick={toggleTheme} className="p-3 glass-panel rounded-xl hover:scale-105 transition-transform active:scale-95 border border-white/5">
            {theme === "dark" ? <Sun size={20} className="text-amber-400" /> : <Moon size={20} className="text-indigo-600" />}
          </button>
        </header>

        {/* Search Section - Enhanced Height */}
        <section className="w-full max-w-3xl flex flex-col items-center mb-24 px-2">
          <form onSubmit={handleSubmit} className="w-full relative group mb-10">
            <input 
              type="text"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Search Pokemon name or ID..."
              className="w-full px-14 py-10 rounded-[40px] glass-panel text-center text-xl font-bold outline-none border-2 border-white/10 focus:border-red-500/30 transition-all shadow-[0_30px_60px_-15px_rgba(0,0,0,0.3)] dark:shadow-[0_30px_60px_-15px_rgba(0,0,0,0.6)]"
            />
            <div className="absolute right-4 inset-y-4 flex items-center">
              <button type="submit" className="px-10 h-full bg-red-500 text-white rounded-[30px] font-black text-xs uppercase tracking-widest hover:bg-red-600 transition-colors shadow-2xl shadow-red-500/30 flex items-center gap-3">
                {loading ? <Loader2 className="animate-spin" size={20} /> : <Search size={20} strokeWidth={3} />}
                <span className="hidden sm:inline">EXECUTE</span>
              </button>
            </div>
          </form>
          <div className="flex gap-3 flex-wrap justify-center">
            {['Pikachu', 'Charizard', 'Gengar', 'Mewtwo', 'Lucario'].map(p => (
              <button key={p} onClick={() => {setSearch(p); fetchPokemon(p);}} className="px-6 py-3 text-[10px] font-bold uppercase tracking-widest glass-panel rounded-xl hover:text-red-500 hover:border-red-500/30 transition-all border border-white/5">
                {p}
              </button>
            ))}
          </div>
        </section>

        {/* Main Interface */}
        <main className="w-full flex flex-col items-center justify-center min-h-[500px]">
          
          {loading && (
            <div className="flex flex-col items-center py-20 animate-pulse">
              <div className="w-16 h-16 border-4 border-red-500 border-t-transparent rounded-full animate-spin mb-6" />
              <p className="text-[10px] font-bold tracking-[0.4em] uppercase opacity-40">Syncing Intelligence Node...</p>
            </div>
          )}

          {error && !loading && (
            <div className="glass-panel p-12 rounded-[40px] border-2 border-red-500/20 text-center max-w-md animate-fade-in shadow-2xl">
              <AlertCircle size={48} className="text-red-500 mx-auto mb-6" />
              <h2 className="text-xl font-black uppercase mb-3">Scanning Error</h2>
              <p className="text-sm opacity-60 mb-8 px-4">{error}</p>
              <button onClick={() => {setError(null); setSearch("");}} className="px-10 py-4 bg-red-500 text-white rounded-2xl font-black text-[10px] uppercase tracking-widest shadow-lg shadow-red-500/20">Reset Terminal</button>
            </div>
          )}

          {!loading && !error && pokemon && (
            <div className="w-full grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-12 items-start animate-fade-in px-2">
              
              {/* Profile Side */}
              <div className="flex flex-col gap-8">
                
                {/* Physical Metrics First */}
                <div className="grid grid-cols-2 gap-6">
                  <div className="glass-panel p-8 rounded-[36px] flex flex-col items-center text-center shadow-xl border border-white/5 transition-all hover:bg-white/5">
                    <div className="p-3 bg-blue-500/10 rounded-xl mb-4"><Ruler size={24} className="text-blue-500" /></div>
                    <span className="text-[9px] uppercase font-bold tracking-widest opacity-40 mb-1.5">Height</span>
                    <span className="text-2xl font-black">{(pokemon.height / 10).toFixed(1)}m</span>
                  </div>
                  <div className="glass-panel p-8 rounded-[36px] flex flex-col items-center text-center shadow-xl border border-white/5 transition-all hover:bg-white/5">
                    <div className="p-3 bg-orange-500/10 rounded-xl mb-4"><Weight size={24} className="text-orange-500" /></div>
                    <span className="text-[9px] uppercase font-bold tracking-widest opacity-40 mb-1.5">Weight</span>
                    <span className="text-2xl font-black">{(pokemon.weight / 10).toFixed(1)}kg</span>
                  </div>
                </div>

                {/* Main Profile Card */}
                <div className="glass-panel p-10 rounded-[56px] flex flex-col items-center text-center relative overflow-hidden shadow-2xl border border-white/10 w-full">
                  <div className="absolute inset-0 bg-gradient-to-br from-white/5 to-transparent opacity-50 pointer-events-none" />
                  
                  <div className="relative z-10 w-full flex flex-col items-center">
                    <div className="mb-10">
                      <div className="text-[9px] font-bold tracking-[0.4em] opacity-40 uppercase mb-3">NODE_ID: {pokemon.id.toString().padStart(4, '0')}</div>
                      <h2 className="text-5xl font-black capitalize tracking-tighter mb-6">{pokemon.name}</h2>
                      <div className="flex gap-2.5 justify-center flex-wrap">
                        {pokemon.types.map(t => (
                          <span key={t.type.name} className="px-7 py-2 rounded-full text-[9px] font-bold uppercase tracking-widest text-white shadow-xl border border-white/10" style={{ backgroundColor: getThemeColor(t.type.name) }}>
                            {t.type.name}
                          </span>
                        ))}
                      </div>
                    </div>

                    <div className="w-full max-w-[280px] aspect-square flex items-center justify-center p-6 bg-black/5 dark:bg-white/5 rounded-full border border-white/5 shadow-inner">
                      <img 
                        src={pokemon.sprites?.other['official-artwork']?.front_default || pokemon.sprites?.front_default} 
                        alt={pokemon.name}
                        className="max-w-full max-h-full object-contain drop-shadow-[0_25px_50px_rgba(0,0,0,0.5)]"
                      />
                    </div>
                  </div>
                </div>
              </div>

              {/* Data Side */}
              <div className="flex flex-col gap-8">
                
                {/* Combat Statistics Card */}
                <div className="glass-panel p-10 rounded-[56px] shadow-2xl border border-white/10 flex flex-col items-center w-full">
                  <div className="flex items-center gap-3.5 mb-14 text-red-500">
                    <div className="p-3 bg-red-500/10 rounded-xl"><Activity size={24} /></div>
                    <h3 className="text-lg font-black uppercase tracking-widest">Combat Matrix</h3>
                  </div>
                  
                  <div className="w-full grid grid-cols-2 sm:grid-cols-3 gap-6 lg:gap-8 px-2">
                    <StatNode label="HP" value={pokemon.stats[0].base_stat} color="#ef4444" icon={Heart} />
                    <StatNode label="Attack" value={pokemon.stats[1].base_stat} color="#f97316" icon={Zap} />
                    <StatNode label="Defense" value={pokemon.stats[2].base_stat} color="#eab308" icon={Shield} />
                    <StatNode label="Sp. Atk" value={pokemon.stats[3].base_stat} color="#3b82f6" icon={Zap} />
                    <StatNode label="Sp. Def" value={pokemon.stats[4].base_stat} color="#22c55e" icon={Shield} />
                    <StatNode label="Speed" value={pokemon.stats[5].base_stat} color="#ec4899" icon={Activity} />
                  </div>
                </div>

                {/* Abilities & Training Grid */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                  <div className="glass-panel p-8 rounded-[36px] flex flex-col items-center text-center shadow-xl border border-white/5">
                    <div className="p-3 bg-amber-500/10 rounded-xl text-amber-500 mb-6"><Zap size={20} /></div>
                    <h4 className="text-[10px] font-black uppercase tracking-widest mb-8 opacity-60">Abilities</h4>
                    <div className="flex flex-col gap-3 w-full max-w-[180px]">
                      {pokemon.abilities.map(a => (
                        <div key={a.ability.name} className="px-4 py-3.5 bg-black/5 dark:bg-white/5 rounded-2xl text-[10px] font-bold capitalize flex flex-col items-center border border-white/5 shadow-sm">
                          <span>{a.ability.name.replace('-', ' ')}</span>
                          {a.is_hidden && <span className="text-[7px] text-amber-500 font-black uppercase mt-1.5 tracking-tighter">Hidden Passive</span>}
                        </div>
                      ))}
                    </div>
                  </div>

                  <div className="glass-panel p-8 rounded-[36px] flex flex-col items-center text-center shadow-xl border border-white/5">
                    <div className="p-3 bg-blue-500/10 rounded-xl text-blue-500 mb-6"><Info size={20} /></div>
                    <h4 className="text-[10px] font-black uppercase tracking-widest mb-8 opacity-60">Training</h4>
                    <div className="w-full max-w-[180px] space-y-5">
                      <div className="flex flex-col items-center border-b border-white/5 pb-4">
                        <span className="text-[8px] font-bold uppercase tracking-widest opacity-30 mb-1.5">Exp Yield</span>
                        <span className="text-2xl font-black tabular-nums">{pokemon.base_experience}</span>
                      </div>
                      <div className="flex flex-col items-center border-b border-white/5 pb-4">
                        <span className="text-[8px] font-bold uppercase tracking-widest opacity-30 mb-1.5">Held Items</span>
                        <span className="text-2xl font-black tabular-nums">{pokemon.held_items.length}</span>
                      </div>
                      <div className="flex flex-col items-center">
                        <span className="text-[8px] font-bold uppercase tracking-widest opacity-30 mb-1.5">Move Pool</span>
                        <span className="text-2xl font-black tabular-nums">{pokemon.moves.length}</span>
                      </div>
                    </div>
                  </div>
                </div>
              </div>

            </div>
          )}

          {!hasSearched && (
            <div className="flex flex-col items-center py-20 text-center max-w-md animate-fade-in px-4">
              <div className="w-24 h-24 bg-red-500/10 rounded-[36px] flex items-center justify-center text-red-500 mb-10 shadow-inner border border-red-500/10">
                <Search size={40} strokeWidth={3} />
              </div>
              <h2 className="text-4xl font-black tracking-tighter mb-5 uppercase leading-none">Console Ready</h2>
              <p className="text-sm font-bold opacity-40 mb-12 leading-relaxed">Engage the species network by entering a unique identifier above. Combat data and biological metrics will be synchronized instantly.</p>
              <div className="flex items-center gap-4 text-[9px] font-bold tracking-[0.4em] opacity-30 uppercase">
                <div className="w-2.5 h-2.5 bg-green-500 rounded-full animate-ping" />
                Network Online
              </div>
            </div>
          )}
        </main>

        <footer className="w-full border-t border-white/5 pt-16 mt-24 flex flex-col items-center opacity-20">
          <p className="text-[9px] font-bold uppercase tracking-[0.5em]">© 2026 Pokedex Advanced Interface Systems</p>
        </footer>
      </div>
    </div>
  );
}