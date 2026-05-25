"use client";

import { useState } from "react";

const genres = [
  { name: "Action", emoji: "⚔️", count: 1240, desc: "Epic battles & thrilling adventures", gradient: "from-coral/15 to-peach/15", accent: "text-coral", hoverGlow: "hover:neon-sakura" },
  { name: "Romance", emoji: "💕", count: 980, desc: "Heartwarming love stories", gradient: "from-sakura/15 to-rose/15", accent: "text-sakura", hoverGlow: "hover:neon-sakura" },
  { name: "Isekai", emoji: "🌀", count: 650, desc: "Another world awaits you", gradient: "from-violet/15 to-lavender/15", accent: "text-lavender", hoverGlow: "hover:neon-lavender" },
  { name: "Horror", emoji: "👻", count: 320, desc: "Spine-chilling nightmares", gradient: "from-violet/10 to-rose/10", accent: "text-rose", hoverGlow: "hover:neon-lavender" },
  { name: "Comedy", emoji: "😂", count: 1100, desc: "Non-stop laughter guaranteed", gradient: "from-lemon/15 to-peach/15", accent: "text-lemon", hoverGlow: "hover:neon-sakura" },
  { name: "Sci-Fi", emoji: "🚀", count: 480, desc: "Futuristic worlds & technology", gradient: "from-aqua/15 to-sky-blue/15", accent: "text-aqua", hoverGlow: "hover:neon-aqua" },
  { name: "Slice of Life", emoji: "🌸", count: 760, desc: "Beautiful everyday moments", gradient: "from-sakura-soft/15 to-rose/15", accent: "text-sakura-soft", hoverGlow: "hover:neon-sakura" },
  { name: "Fantasy", emoji: "🐉", count: 890, desc: "Magic & mythical creatures", gradient: "from-mint/15 to-aqua/15", accent: "text-mint", hoverGlow: "hover:neon-aqua" },
];

export default function GenreExplorer() {
  const [hoveredGenre, setHoveredGenre] = useState(null);

  return (
    <section id="genres" className="relative py-20 sm:py-28">
      {/* BG */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-[30%] right-0 w-[400px] h-[400px] rounded-full animate-glow"
          style={{ background: "radial-gradient(circle, rgba(92,225,230,0.05), transparent 70%)" }} />
      </div>

      <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Genre Header */}
        <div className="text-center mb-12">
          <div className="animate-slide-up" style={{ opacity: 0 }}>
            <span className="cute-badge mb-4 inline-flex">
              <span className="animate-wiggle inline-block">🎨</span>
              <span>Browse by Genre</span>
            </span>
          </div>
          <div className="animate-slide-up delay-200" style={{ opacity: 0 }}>
            <h2 className="section-heading mb-3">
              Explore <span className="gradient-text-cool">Every Genre</span>
            </h2>
          </div>
          <div className="animate-slide-up delay-300" style={{ opacity: 0 }}>
            <p className="text-text-secondary text-base max-w-2xl mx-auto">
              From heart-pounding action to heartwarming romance — find the world that speaks to you 💖
            </p>
          </div>
        </div>

        {/* Genre Grid */}
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-4">
          {genres.map((genre, idx) => (
            <div
              key={genre.name}
              className={`group relative glass-card rounded-2xl p-5 cursor-pointer animated-border ${genre.hoverGlow}
                         transition-all duration-500`}
              style={{
                animation: `slide-up 0.5s ease forwards`,
                animationDelay: `${0.4 + idx * 0.08}s`,
                opacity: 0,
              }}
              onMouseEnter={() => setHoveredGenre(idx)}
              onMouseLeave={() => setHoveredGenre(null)}
              id={`genre-${genre.name.toLowerCase().replace(/ /g, "-")}`}
            >
              {/* Hover gradient bg */}
              <div className={`absolute inset-0 rounded-2xl bg-gradient-to-br ${genre.gradient} opacity-0 group-hover:opacity-100 transition-opacity duration-500`} />

              <div className="relative z-10">
                {/* Emoji */}
                <div className={`text-4xl mb-4 transition-all duration-500
                  ${hoveredGenre === idx ? "scale-130 animate-wiggle" : "group-hover:scale-125"}`}>
                  {genre.emoji}
                </div>

                {/* Name */}
                <h3 className={`text-sm font-bold mb-0.5 transition-colors duration-300 group-hover:${genre.accent}`}
                  style={{ fontFamily: "var(--font-outfit)" }}>
                  {genre.name}
                </h3>

                {/* Desc */}
                <p className="text-[10px] text-text-muted mb-3 leading-relaxed">{genre.desc}</p>

                {/* Bottom */}
                <div className="flex items-center justify-between">
                  <span className={`text-[10px] font-semibold ${genre.accent}`}>
                    {genre.count.toLocaleString()} titles
                  </span>
                  <div className="w-6 h-6 rounded-lg bg-bg-card flex items-center justify-center
                                  group-hover:bg-gradient-to-r group-hover:from-sakura group-hover:to-violet
                                  transition-all duration-300 group-hover:scale-110">
                    <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={2.5} stroke="currentColor"
                      className="w-3 h-3 text-text-muted group-hover:text-white transition-colors">
                      <path strokeLinecap="round" strokeLinejoin="round" d="M13.5 4.5 21 12m0 0-7.5 7.5M21 12H3" />
                    </svg>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

