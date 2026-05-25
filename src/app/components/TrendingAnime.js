"use client";

import Image from "next/image";
import { useRef, useState } from "react";

const trendingAnime = [
  {
    title: "Sousou no Frieren",
    titleEn: "Frieren: Beyond Journey's End",
    genre: "Adventure • Drama • Fantasy",
    rating: 9.33,
    episodes: 28,
    image: "https://cdn.myanimelist.net/images/anime/1015/138006l.jpg",
    rank: 1,
    status: "Completed",
    statusColor: "text-sky-blue",
  },
  {
    title: "Fullmetal Alchemist: Brotherhood",
    titleEn: "FMAB",
    genre: "Action • Adventure • Drama",
    rating: 9.09,
    episodes: 64,
    image: "https://cdn.myanimelist.net/images/anime/1208/94745l.jpg",
    rank: 2,
    status: "Completed",
    statusColor: "text-sky-blue",
  },
  {
    title: "Steins;Gate",
    titleEn: "Steins;Gate",
    genre: "Drama • Sci-Fi • Suspense",
    rating: 9.07,
    episodes: 24,
    image: "https://cdn.myanimelist.net/images/anime/1935/127974l.jpg",
    rank: 3,
    status: "Completed",
    statusColor: "text-sky-blue",
  },
  {
    title: "Gintama°",
    titleEn: "Gintama Season 4",
    genre: "Action • Comedy • Sci-Fi",
    rating: 9.06,
    episodes: 51,
    image: "https://cdn.myanimelist.net/images/anime/3/72078l.jpg",
    rank: 4,
    status: "Completed",
    statusColor: "text-sky-blue",
  },
  {
    title: "Shingeki no Kyojin: The Final Season",
    titleEn: "Attack on Titan Final Season",
    genre: "Action • Drama • Suspense",
    rating: 9.05,
    episodes: 16,
    image: "https://cdn.myanimelist.net/images/anime/1948/120625l.jpg",
    rank: 5,
    status: "Completed",
    statusColor: "text-sky-blue",
  },
  {
    title: "Hunter x Hunter (2011)",
    titleEn: "Hunter x Hunter",
    genre: "Action • Adventure • Fantasy",
    rating: 9.04,
    episodes: 148,
    image: "https://cdn.myanimelist.net/images/anime/1337/99013l.jpg",
    rank: 6,
    status: "Completed",
    statusColor: "text-sky-blue",
  },
  {
    title: "Kaguya-sama wa Kokurasetai: Ultra Romantic",
    titleEn: "Kaguya-sama S3",
    genre: "Comedy • Romance",
    rating: 9.02,
    episodes: 13,
    image: "https://cdn.myanimelist.net/images/anime/1160/122627l.jpg",
    rank: 7,
    status: "Completed",
    statusColor: "text-sky-blue",
  },
  {
    title: "One Piece",
    titleEn: "One Piece",
    genre: "Action • Adventure • Fantasy",
    rating: 8.72,
    episodes: "1100+",
    image: "https://cdn.myanimelist.net/images/anime/1244/138851l.jpg",
    rank: 8,
    status: "Airing",
    statusColor: "text-mint",
  },
];

function StarRating({ rating }) {
  const stars = Math.round(rating / 2); // Convert 10-scale to 5-stars
  return (
    <div className="flex items-center gap-1">
      <div className="flex gap-0.5">
        {[...Array(5)].map((_, i) => (
          <svg key={i} xmlns="http://www.w3.org/2000/svg" viewBox="0 0 20 20" fill="currentColor"
            className={`w-3 h-3 ${i < stars ? "text-lemon" : "text-border-color"}`}>
            <path fillRule="evenodd" d="M10.868 2.884c-.321-.772-1.415-.772-1.736 0l-1.83 4.401-4.753.381c-.833.067-1.171 1.107-.536 1.651l3.62 3.102-1.106 4.637c-.194.813.691 1.456 1.405 1.02L10 15.591l4.069 2.485c.713.436 1.598-.207 1.404-1.02l-1.106-4.637 3.62-3.102c.635-.544.297-1.584-.536-1.65l-4.752-.382-1.831-4.401Z" clipRule="evenodd" />
          </svg>
        ))}
      </div>
      <span className="text-[10px] font-bold text-lemon ml-0.5">⭐ {rating}</span>
    </div>
  );
}

export default function TrendingAnime() {
  const scrollRef = useRef(null);
  const [hoveredCard, setHoveredCard] = useState(null);

  const scroll = (dir) => {
    if (scrollRef.current) {
      scrollRef.current.scrollBy({
        left: dir === "left" ? -340 : 340,
        behavior: "smooth",
      });
    }
  };

  return (
    <section id="trending" className="relative py-20 sm:py-28">
      {/* BG */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute bottom-0 left-[20%] w-[500px] h-[500px] rounded-full animate-glow"
          style={{ background: "radial-gradient(circle, rgba(253,224,71,0.04), transparent 70%)" }} />
      </div>

      <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="flex flex-col sm:flex-row items-start sm:items-end justify-between mb-10 gap-4">
          <div>
            <div className="animate-slide-up" style={{ opacity: 0 }}>
              <span className="cute-badge mb-4 inline-flex">
                <span className="animate-heart-beat inline-block">🔥</span>
                <span>Hot Right Now</span>
              </span>
            </div>
            <div className="animate-slide-up delay-200" style={{ opacity: 0 }}>
              <h2 className="section-heading">
                <span className="gradient-text-warm">Trending</span> Anime
              </h2>
            </div>
            <div className="animate-slide-up delay-300" style={{ opacity: 0 }}>
              <p className="text-text-secondary text-sm mt-2 max-w-md">
                Top rated anime dari MyAnimeList — data langsung dari database kami ✨
              </p>
            </div>
          </div>

          {/* Scroll Controls */}
          <div className="flex gap-2 animate-slide-up delay-300" style={{ opacity: 0 }}>
            <button onClick={() => scroll("left")}
              className="w-10 h-10 rounded-xl glass-card flex items-center justify-center
                         text-text-secondary hover:text-text-primary hover:neon-sakura transition-all duration-300 hover:scale-110"
              id="trending-scroll-left" aria-label="Scroll left">
              <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={2} stroke="currentColor" className="w-5 h-5">
                <path strokeLinecap="round" strokeLinejoin="round" d="M15.75 19.5 8.25 12l7.5-7.5" />
              </svg>
            </button>
            <button onClick={() => scroll("right")}
              className="w-10 h-10 rounded-xl glass-card flex items-center justify-center
                         text-text-secondary hover:text-text-primary hover:neon-sakura transition-all duration-300 hover:scale-110"
              id="trending-scroll-right" aria-label="Scroll right">
              <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={2} stroke="currentColor" className="w-5 h-5">
                <path strokeLinecap="round" strokeLinejoin="round" d="m8.25 4.5 7.5 7.5-7.5 7.5" />
              </svg>
            </button>
          </div>
        </div>

        {/* Cards */}
        <div ref={scrollRef}
          className="flex gap-5 overflow-x-auto no-scrollbar pb-4 -mx-4 px-4 snap-x snap-mandatory">
          {trendingAnime.map((anime, idx) => (
            <div key={anime.title}
              className="shrink-0 w-[260px] sm:w-[280px] snap-start"
              style={{ animation: `slide-up 0.5s ease forwards`, animationDelay: `${idx * 0.1}s`, opacity: 0 }}
              onMouseEnter={() => setHoveredCard(idx)}
              onMouseLeave={() => setHoveredCard(null)}
            >
              <div className={`glass-card rounded-2xl overflow-hidden cursor-pointer animated-border
                              transition-all duration-500 ${hoveredCard === idx ? "neon-sakura scale-[1.03]" : ""}`}>
                {/* Image */}
                <div className="relative aspect-[3/4] overflow-hidden group">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src={anime.image}
                    alt={anime.title}
                    className="absolute inset-0 w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                    loading="lazy"
                  />

                  {/* Overlays */}
                  <div className="absolute inset-0 bg-gradient-to-t from-bg-primary via-bg-primary/20 to-transparent" />

                  {/* Rank Badge */}
                  <div className="absolute top-3 left-3 w-9 h-9 rounded-xl bg-gradient-to-br from-sakura to-violet
                                  flex items-center justify-center font-extrabold text-sm text-white shadow-lg shadow-sakura/30"
                    style={{ fontFamily: "var(--font-outfit)" }}>
                    #{anime.rank}
                  </div>

                  {/* Status Badge */}
                  <div className="absolute top-3 right-3 glass-card rounded-lg px-2.5 py-1">
                    <span className={`text-[10px] font-bold ${anime.statusColor} flex items-center gap-1`}>
                      {anime.status === "Airing" && <span className="w-1.5 h-1.5 rounded-full bg-mint animate-pulse" />}
                      {anime.status}
                    </span>
                  </div>

                  {/* Hover Action */}
                  <div className={`absolute inset-0 flex items-center justify-center transition-all duration-500
                    ${hoveredCard === idx ? "opacity-100" : "opacity-0"}`}>
                    <button className="btn-kawaii text-xs py-2 px-5 animate-bounce-in">
                      View Details ✨
                    </button>
                  </div>

                  {/* Bottom Info */}
                  <div className="absolute bottom-0 left-0 right-0 p-4">
                    <h3 className="font-bold text-base mb-1 text-white line-clamp-2" style={{ fontFamily: "var(--font-outfit)" }}>
                      {anime.title}
                    </h3>
                    <div className="flex items-center justify-between mb-2">
                      <span className="text-[10px] text-white/70 font-medium">{anime.genre}</span>
                      <span className="text-[10px] text-white/50">{anime.episodes} eps</span>
                    </div>
                    <StarRating rating={anime.rating} />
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
