"use client";

import Image from "next/image";
import { useEffect, useState, useRef, useCallback } from "react";

/* Protagonist characters from top 8 anime */
const heroCharacters = [
  { src: "/char_frieren.png", name: "Frieren", anime: "Sousou no Frieren" },
  { src: "/char_edward.png", name: "Edward Elric", anime: "Fullmetal Alchemist: Brotherhood" },
  { src: "/char_okabe.png", name: "Okabe Rintaro", anime: "Steins;Gate" },
  { src: "/char_gintoki.png", name: "Gintoki Sakata", anime: "Gintama" },
  { src: "/char_eren.png", name: "Eren Yeager", anime: "Attack on Titan" },
  { src: "/char_gon.png", name: "Gon Freecss", anime: "Hunter x Hunter" },
  { src: "/char_ichigo.png", name: "Ichigo Kurosaki", anime: "Bleach: TYBW" },
  { src: "/char_luffy.png", name: "Monkey D. Luffy", anime: "One Piece" },
];

/* Scroll to embedded AI chat section & focus input */
function scrollToChat() {
  const section = document.getElementById("discover");
  if (section) {
    section.scrollIntoView({ behavior: "smooth" });
    setTimeout(() => {
      const input = document.getElementById("chat-input");
      if (input) input.focus();
    }, 600);
  }
}

/* Kawaii floating decoration items */
const floatingItems = [
  { emoji: "🌸", size: 22, x: 5, y: 15, dur: 7, delay: 0 },
  { emoji: "✦", size: 14, x: 12, y: 65, dur: 5, delay: 1.2 },
  { emoji: "⭐", size: 16, x: 88, y: 20, dur: 8, delay: 0.5 },
  { emoji: "🎌", size: 18, x: 92, y: 70, dur: 6, delay: 2 },
  { emoji: "💫", size: 15, x: 25, y: 80, dur: 9, delay: 0.8 },
  { emoji: "🌙", size: 20, x: 78, y: 45, dur: 7, delay: 1.5 },
  { emoji: "✨", size: 13, x: 45, y: 10, dur: 5.5, delay: 0.3 },
  { emoji: "🦊", size: 18, x: 65, y: 85, dur: 8, delay: 2.5 },
  { emoji: "🍡", size: 16, x: 35, y: 35, dur: 6.5, delay: 1 },
  { emoji: "⋆", size: 12, x: 55, y: 55, dur: 4, delay: 0.7 },
  { emoji: "🎀", size: 15, x: 8, y: 45, dur: 7, delay: 1.8 },
  { emoji: "♡", size: 14, x: 72, y: 12, dur: 6, delay: 2.2 },
  { emoji: "🌟", size: 13, x: 42, y: 75, dur: 5, delay: 0.4 },
  { emoji: "🫧", size: 18, x: 95, y: 40, dur: 9, delay: 3 },
];

const moodOptions = [
  { emoji: "⚔️", label: "Action-packed battles", color: "from-coral to-peach" },
  { emoji: "💕", label: "Heartwarming romance", color: "from-sakura to-rose" },
  { emoji: "😂", label: "Laugh out loud comedy", color: "from-lemon to-peach" },
  { emoji: "🌀", label: "Isekai adventure", color: "from-violet to-lavender" },
  { emoji: "🧠", label: "Mind-bending thriller", color: "from-aqua to-sky-blue" },
  { emoji: "🌸", label: "Peaceful slice of life", color: "from-sakura-soft to-rose" },
];

export default function Hero() {
  const [activeMood, setActiveMood] = useState(null);
  const [typedText, setTypedText] = useState("");
  const [charIndex, setCharIndex] = useState(0);
  const [charFade, setCharFade] = useState(true);
  const heroRef = useRef(null);
  const wasHidden = useRef(false);
  const fullText = "Find Your Next Anime Obsession";

  // Typing effect
  useEffect(() => {
    let i = 0;
    const timer = setInterval(() => {
      if (i <= fullText.length) {
        setTypedText(fullText.slice(0, i));
        i++;
      } else {
        clearInterval(timer);
      }
    }, 60);
    return () => clearInterval(timer);
  }, []);

  // Scroll observer: switch character when hero scrolls out and back in
  useEffect(() => {
    var observer = new IntersectionObserver(
      function (entries) {
        var entry = entries[0];
        if (!entry.isIntersecting) {
          wasHidden.current = true;
        } else if (wasHidden.current) {
          wasHidden.current = false;
          setCharFade(false);
          setTimeout(function () {
            setCharIndex(function (prev) {
              var next;
              do {
                next = Math.floor(Math.random() * heroCharacters.length);
              } while (next === prev && heroCharacters.length > 1);
              return next;
            });
            setCharFade(true);
          }, 300);
        }
      },
      { threshold: 0.15 }
    );
    if (heroRef.current) {
      observer.observe(heroRef.current);
    }
    return function () { observer.disconnect(); };
  }, []);

  var currentChar = heroCharacters[charIndex];

  return (
    <section
      id="home"
      ref={heroRef}
      className="relative min-h-screen flex items-center justify-center overflow-hidden pt-20 pb-12"
      style={{ background: "var(--gradient-hero)" }}
    >
      {/* Animated Gradient Orbs */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden">
        <div className="absolute top-[10%] left-[15%] w-[450px] h-[450px] rounded-full animate-glow"
          style={{ background: "radial-gradient(circle, rgba(255,107,157,0.12), transparent 70%)" }} />
        <div className="absolute bottom-[20%] right-[10%] w-[500px] h-[500px] rounded-full animate-glow delay-300"
          style={{ background: "radial-gradient(circle, rgba(183,148,246,0.10), transparent 70%)" }} />
        <div className="absolute top-[50%] left-[50%] -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] rounded-full animate-glow delay-700"
          style={{ background: "radial-gradient(circle, rgba(92,225,230,0.06), transparent 70%)" }} />
      </div>

      {/* Floating Kawaii Items */}
      <div className="absolute inset-0 pointer-events-none">
        {floatingItems.map((item, i) => (
          <span
            key={i}
            className="absolute select-none"
            style={{
              left: `${item.x}%`,
              top: `${item.y}%`,
              fontSize: `${item.size}px`,
              animation: `${i % 2 === 0 ? "float" : "float-reverse"} ${item.dur}s ease-in-out infinite`,
              animationDelay: `${item.delay}s`,
              opacity: 0.5,
              filter: "drop-shadow(0 0 8px rgba(255,107,157,0.3))",
            }}
          >
            {item.emoji}
          </span>
        ))}
      </div>

      {/* Meteor streaks (dark mode only) */}
      <div className="absolute inset-0 pointer-events-none">
        {[...Array(3)].map((_, i) => (
          <div
            key={i}
            className="absolute w-px h-24 bg-gradient-to-b from-sakura/40 to-transparent rotate-[135deg]"
            style={{
              right: `${15 + i * 25}%`,
              top: `${5 + i * 15}%`,
              animation: `meteor ${5 + i * 2}s linear infinite`,
              animationDelay: `${i * 3}s`,
            }}
          />
        ))}
      </div>

      {/* Dot Grid Pattern */}
      <div className="absolute inset-0 pointer-events-none opacity-[0.04]"
        style={{
          backgroundImage: "radial-gradient(circle, currentColor 1px, transparent 1px)",
          backgroundSize: "40px 40px",
        }}
      />

      {/* Content */}
      <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 w-full">
        <div className="flex flex-col lg:flex-row items-center gap-10 lg:gap-16">
          {/* Left: Text */}
          <div className="flex-1 text-center lg:text-left space-y-7">
            {/* Badge */}
            <div className="animate-slide-up" style={{ opacity: 0 }}>
              <span className="cute-badge">
                <span className="animate-heart-beat inline-block">💖</span>
                <span>AI-Powered • 10K+ Titles • Free</span>
              </span>
            </div>

            {/* Heading with typing effect */}
            <div className="animate-slide-up delay-200" style={{ opacity: 0 }}>
              <h1
                className="text-4xl sm:text-5xl lg:text-6xl xl:text-[4.2rem] font-extrabold leading-[1.08] tracking-tight"
                style={{ fontFamily: "var(--font-outfit)" }}
              >
                <span className="text-text-primary">{typedText.slice(0, 15)}</span>
                {typedText.length > 15 && (
                  <>
                    <br className="hidden sm:block" />
                    <span className="gradient-text">{typedText.slice(15)}</span>
                  </>
                )}
                <span className="inline-block w-0.5 h-[1em] bg-sakura ml-1 animate-[pulse_1s_infinite]" />
              </h1>
            </div>

            {/* Subtitle */}
            <div className="animate-slide-up delay-400" style={{ opacity: 0 }}>
              <p className="text-base sm:text-lg text-text-secondary max-w-xl mx-auto lg:mx-0 leading-relaxed">
                Tell our cute AI assistant what you love watching, and get{" "}
                <span className="font-semibold text-sakura">perfectly matched</span> anime
                recommendations in seconds. No more endless scrolling!{" "}
                <span className="animate-wave inline-block">🎌</span>
              </p>
            </div>

            {/* Mood Selector */}
            <div className="animate-slide-up delay-500" style={{ opacity: 0 }}>
              <p className="text-xs font-semibold text-text-muted uppercase tracking-wider mb-3">
                ✨ What&apos;s your mood today?
              </p>
              <div className="flex flex-wrap gap-2 justify-center lg:justify-start">
                {moodOptions.map((mood, idx) => (
                  <button
                    key={mood.label}
                    onClick={() => setActiveMood(activeMood === idx ? null : idx)}
                    className={`group flex items-center gap-2 px-3.5 py-2 rounded-xl text-xs font-semibold
                               transition-all duration-400 border
                               ${activeMood === idx
                                 ? `bg-gradient-to-r ${mood.color} text-white border-transparent shadow-lg scale-105`
                                 : "glass-card border-border-color text-text-secondary hover:text-text-primary"
                               }`}
                  >
                    <span className={`text-base transition-transform duration-300 ${activeMood === idx ? "animate-wiggle" : "group-hover:scale-125"}`}>
                      {mood.emoji}
                    </span>
                    <span className="hidden sm:inline">{mood.label}</span>
                  </button>
                ))}
              </div>
            </div>

            {/* Search Bar — Scrolls to AI Chat */}
            <div className="animate-slide-up delay-600" style={{ opacity: 0 }}>
              <div className="relative max-w-lg mx-auto lg:mx-0" id="hero-search">
                <div className="animated-border rounded-2xl">
                  <div className="glass rounded-2xl p-1">
                    <div className="flex items-center gap-3 bg-bg-input rounded-xl px-4 py-3.5 cursor-pointer" onClick={scrollToChat}>
                      <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-sakura to-violet flex items-center justify-center shrink-0">
                        <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={2} stroke="white" className="w-4 h-4">
                          <path strokeLinecap="round" strokeLinejoin="round" d="M9.813 15.904 9 18.75l-.813-2.846a4.5 4.5 0 0 0-3.09-3.09L2.25 12l2.846-.813a4.5 4.5 0 0 0 3.09-3.09L9 5.25l.813 2.846a4.5 4.5 0 0 0 3.09 3.09L15.75 12l-2.846.813a4.5 4.5 0 0 0-3.09 3.09ZM18.259 8.715 18 9.75l-.259-1.035a3.375 3.375 0 0 0-2.455-2.456L14.25 6l1.036-.259a3.375 3.375 0 0 0 2.455-2.456L18 2.25l.259 1.035a3.375 3.375 0 0 0 2.455 2.456L21.75 6l-1.036.259a3.375 3.375 0 0 0-2.455 2.456Z" />
                        </svg>
                      </div>
                      <span className="flex-1 text-text-muted text-sm pointer-events-none">
                        {activeMood !== null ? moodOptions[activeMood].label : "Tanya AI soal anime favoritmu... 💬"}
                      </span>
                      <button
                        type="button"
                        className="btn-kawaii text-xs py-2 px-5 shrink-0"
                        id="hero-search-btn"
                      >
                        Discover ✨
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Stats Row */}
            <div className="animate-slide-up delay-700" style={{ opacity: 0 }}>
              <div className="flex flex-wrap items-center justify-center lg:justify-start gap-6 pt-1">
                {[
                  { value: "10K+", label: "Anime Titles", emoji: "📺" },
                  { value: "50K+", label: "Happy Users", emoji: "💖" },
                  { value: "98%", label: "Match Rate", emoji: "🎯" },
                ].map((stat, i) => (
                  <div key={stat.label} className="flex items-center gap-3 group">
                    <div className="w-10 h-10 rounded-xl glass-card flex items-center justify-center text-lg
                                    group-hover:scale-110 group-hover:neon-sakura transition-all duration-300">
                      {stat.emoji}
                    </div>
                    <div>
                      <div className="text-lg font-extrabold gradient-text-warm leading-tight">{stat.value}</div>
                      <div className="text-[10px] text-text-muted font-medium uppercase tracking-wider">{stat.label}</div>
                    </div>
                    {i < 2 && (
                      <div className="hidden sm:block w-px h-8 bg-border-color ml-3" />
                    )}
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Right: Character Showcase */}
          <div className="flex-1 flex justify-center lg:justify-end animate-slide-up delay-400" style={{ opacity: 0 }}>
            <div className="relative">
              {/* Orbiting items */}
              <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
                {["⭐", "🌸", "✨"].map(function (emoji, i) {
                  return (
                    <span
                      key={i}
                      className="absolute text-lg"
                      style={{
                        animation: "orbit " + (15 + i * 5) + "s linear infinite",
                        animationDelay: i * 2 + "s",
                        opacity: 0.7,
                      }}
                    >
                      {emoji}
                    </span>
                  );
                })}
              </div>

              {/* Glow backdrop */}
              <div className="absolute -inset-8 rounded-[2rem] animate-glow"
                style={{ background: "linear-gradient(135deg, rgba(255,107,157,0.15), rgba(183,148,246,0.15), rgba(92,225,230,0.1))" }}></div>

              {/* Character image with fade transition */}
              <div className="relative animate-float w-[360px] h-[440px] sm:w-[400px] sm:h-[480px] lg:w-[440px] lg:h-[520px] flex items-end justify-center">
                <div
                  className="relative w-full h-full flex items-end justify-center"
                  style={{
                    transition: "opacity 0.4s ease, transform 0.4s ease",
                    opacity: charFade ? 1 : 0,
                    transform: charFade ? "scale(1) translateY(0)" : "scale(0.95) translateY(10px)",
                  }}
                >
                  <Image
                    src={`${currentChar.src}?v=${Date.now()}`}
                    alt={currentChar.name}
                    width={440}
                    height={520}
                    className="object-contain drop-shadow-2xl"
                    style={{ filter: "drop-shadow(0 20px 40px rgba(255,107,157,0.3))" }}
                    priority
                    unoptimized={true}
                  />
                </div>

                {/* Character name label */}
                <div
                  className="absolute bottom-2 left-1/2 -translate-x-1/2 glass-card rounded-2xl px-4 py-2.5 text-center"
                  style={{
                    transition: "opacity 0.4s ease",
                    opacity: charFade ? 1 : 0,
                  }}
                >
                  <div className="text-sm font-bold gradient-text" style={{ fontFamily: "var(--font-outfit)" }}>{currentChar.name}</div>
                  <div className="text-[10px] text-text-muted font-medium">{currentChar.anime}</div>
                </div>
              </div>

              {/* Floating badges */}
              <div className="absolute -top-5 -right-3 glass-card rounded-2xl px-3.5 py-2.5 animate-float delay-200 flex items-center gap-2">
                <span className="text-lg animate-wiggle">🎌</span>
                <div>
                  <div className="text-[10px] text-text-muted font-medium">Top Picks</div>
                  <div className="text-xs font-bold gradient-text">For You</div>
                </div>
              </div>

              <div className="absolute -bottom-3 -left-3 glass-card rounded-2xl px-3.5 py-2.5 animate-float-reverse delay-500 flex items-center gap-2">
                <span className="text-lg animate-heart-beat">💖</span>
                <div>
                  <div className="text-[10px] text-text-muted font-medium">AI Powered</div>
                  <div className="text-xs font-bold gradient-text-cool">Smart Match</div>
                </div>
              </div>

              {/* Online users indicator */}
              <div className="absolute top-1/2 -right-16 hidden xl:flex glass-card rounded-2xl px-3 py-2 items-center gap-2 animate-float delay-700">
                <div className="flex -space-x-1.5">
                  {["🧑‍💻", "👩‍🎨", "🧑‍🎤"].map(function (e, i) {
                    return (
                      <span key={i} className="w-6 h-6 rounded-full bg-bg-tertiary flex items-center justify-center text-xs border border-bg-primary">
                        {e}
                      </span>
                    );
                  })}
                </div>
                <div>
                  <div className="text-[10px] font-bold text-mint flex items-center gap-1">
                    <span className="w-1.5 h-1.5 rounded-full bg-mint animate-pulse"></span>
                    2.4K online
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom Curved Divider */}
      <div className="absolute bottom-0 left-0 right-0 pointer-events-none">
        <svg viewBox="0 0 1440 80" fill="none" className="w-full">
          <path d="M0 80V40C240 70 480 80 720 60C960 40 1200 50 1440 40V80H0Z" fill="var(--bg-primary)" />
        </svg>
      </div>
    </section>
  );
}
