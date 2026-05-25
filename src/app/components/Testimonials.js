"use client";

import { useState, useEffect } from "react";

const testimonials = [
  {
    name: "Sakura_Chan",
    avatar: "🧑‍🎨",
    text: "OtaRecom recommended me Frieren and I literally cried for 3 hours. Best AI ever! 😭💖",
    anime: "Frieren",
    rating: 5,
    badge: "Top Reviewer",
    badgeColor: "from-lemon to-peach",
  },
  {
    name: "NarutoFanboy99",
    avatar: "🧑‍💻",
    text: "I was stuck in an anime slump for months. OtaRecom got me out of it with one recommendation. Vinland Saga changed my life! ⚔️",
    anime: "Vinland Saga",
    rating: 5,
    badge: "Verified Otaku",
    badgeColor: "from-aqua to-mint",
  },
  {
    name: "MidnightMoon",
    avatar: "👩‍🎤",
    text: "The AI actually understands my taste better than my friends do. It knew I'd love Spy x Family before I even asked! 🕵️",
    anime: "Spy x Family",
    rating: 5,
    badge: "Early Adopter",
    badgeColor: "from-sakura to-rose",
  },
  {
    name: "AnimeLord42",
    avatar: "🧙‍♂️",
    text: "I've watched 500+ anime and this AI still manages to suggest things I haven't seen. Absolutely incredible! 🤯",
    anime: "Mob Psycho 100",
    rating: 5,
    badge: "500+ Watched",
    badgeColor: "from-violet to-lavender",
  },
  {
    name: "CozyVibes",
    avatar: "🧑‍🎤",
    text: "Perfect for finding slice of life gems. It recommended Yuru Camp and now I want to go camping! 🏕️✨",
    anime: "Yuru Camp",
    rating: 5,
    badge: "SoL Expert",
    badgeColor: "from-mint to-aqua",
  },
  {
    name: "DarkKnight_X",
    avatar: "🦇",
    text: "Finally an AI that gets dark anime! Recommended me Monster and Psycho-Pass back to back. Chef's kiss! 🖤",
    anime: "Monster",
    rating: 5,
    badge: "Dark Connoisseur",
    badgeColor: "from-violet to-rose",
  },
];

function Stars({ count }) {
  return (
    <div className="flex gap-0.5">
      {[...Array(count)].map((_, i) => (
        <span key={i} className="text-lemon text-xs">⭐</span>
      ))}
    </div>
  );
}

export default function Testimonials() {
  const [activeIdx, setActiveIdx] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setActiveIdx((p) => (p + 1) % testimonials.length);
    }, 5000);
    return () => clearInterval(timer);
  }, []);

  return (
    <section className="relative py-20 sm:py-28">
      {/* BG */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[500px] h-[500px] rounded-full animate-glow"
          style={{ background: "radial-gradient(circle, rgba(255,107,157,0.04), transparent 70%)" }} />
      </div>

      <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-12">
          <div className="animate-slide-up" style={{ opacity: 0 }}>
            <span className="cute-badge mb-4 inline-flex">
              <span className="animate-heart-beat inline-block">💬</span>
              <span>What Otaku Say</span>
            </span>
          </div>
          <div className="animate-slide-up delay-200" style={{ opacity: 0 }}>
            <h2 className="section-heading mb-3">
              Loved by <span className="gradient-text-warm">50,000+</span> Otaku
            </h2>
          </div>
          <div className="animate-slide-up delay-300" style={{ opacity: 0 }}>
            <p className="text-text-secondary text-base max-w-2xl mx-auto">
              Don&apos;t just take our word for it — hear from the anime community! 🌸
            </p>
          </div>
        </div>

        {/* Testimonial Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {testimonials.map((t, idx) => (
            <div
              key={t.name}
              className={`glass-card rounded-2xl p-5 animated-border cursor-default
                         transition-all duration-500
                         ${idx === activeIdx ? "neon-sakura scale-[1.02]" : ""}`}
              style={{
                animation: `slide-up 0.5s ease forwards`,
                animationDelay: `${0.4 + idx * 0.1}s`,
                opacity: 0,
              }}
            >
              {/* Header */}
              <div className="flex items-center gap-3 mb-4">
                <div className="w-11 h-11 rounded-2xl bg-gradient-to-br from-bg-tertiary to-bg-card
                                flex items-center justify-center text-xl border border-border-color">
                  {t.avatar}
                </div>
                <div className="flex-1 min-w-0">
                  <div className="font-bold text-sm truncate" style={{ fontFamily: "var(--font-outfit)" }}>
                    {t.name}
                  </div>
                  <span className={`inline-flex text-[9px] font-bold px-2 py-0.5 rounded-md bg-gradient-to-r ${t.badgeColor} text-white`}>
                    {t.badge}
                  </span>
                </div>
                <Stars count={t.rating} />
              </div>

              {/* Quote */}
              <p className="text-sm text-text-secondary leading-relaxed mb-3">
                &ldquo;{t.text}&rdquo;
              </p>

              {/* Recommended Anime Tag */}
              <div className="flex items-center gap-2">
                <span className="text-[10px] text-text-muted">Discovered via OtaRecom:</span>
                <span className="text-[10px] font-bold text-sakura glass-card rounded-lg px-2 py-1">
                  🎬 {t.anime}
                </span>
              </div>
            </div>
          ))}
        </div>

        {/* Progress Dots */}
        <div className="flex justify-center gap-2 mt-8">
          {testimonials.map((_, idx) => (
            <button
              key={idx}
              onClick={() => setActiveIdx(idx)}
              className={`w-2 h-2 rounded-full transition-all duration-300
                ${idx === activeIdx
                  ? "w-6 bg-gradient-to-r from-sakura to-violet"
                  : "bg-border-color hover:bg-text-muted"
                }`}
              aria-label={`View testimonial ${idx + 1}`}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
