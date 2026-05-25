"use client";

import { useState, useEffect } from "react";
import { useTheme } from "./ThemeProvider";

export default function Navbar() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const { theme, toggleTheme } = useTheme();

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const navLinks = [
    { label: "Home", href: "#home", emoji: "🏠" },
    { label: "Discover", href: "#discover", emoji: "🤖" },
    { label: "Trending", href: "#trending", emoji: "🔥" },
    { label: "Genres", href: "#genres", emoji: "🎨" },
  ];

  return (
    <nav
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500
        ${scrolled ? "glass py-2" : "py-4 bg-transparent"}`}
      id="navbar"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex h-12 items-center justify-between">
          {/* Logo */}
          <a href="#home" className="flex items-center gap-2.5 group" id="logo-link">
            <div className="relative w-9 h-9 rounded-xl bg-gradient-to-br from-sakura to-violet flex items-center justify-center
                            transition-transform duration-500 group-hover:rotate-12 group-hover:scale-110">
              <span className="text-lg leading-none">🌸</span>
              <span className="absolute -top-1.5 -right-1.5 text-[10px] animate-sparkle">✨</span>
              {/* Pulse ring */}
              <span className="absolute inset-0 rounded-xl border-2 border-sakura opacity-0 group-hover:animate-[pulse-ring_1s_ease-out]" />
            </div>
            <div className="flex flex-col">
              <span
                className="text-lg font-extrabold gradient-text tracking-tight leading-tight"
                style={{ fontFamily: "var(--font-outfit)" }}
              >
                OtaRecom
              </span>
              <span className="text-[9px] font-medium text-text-muted tracking-[0.15em] uppercase leading-none">
                AI Anime Engine
              </span>
            </div>
          </a>

          {/* Desktop Nav */}
          <div className="hidden md:flex items-center gap-0.5 p-1 rounded-2xl bg-bg-card/50 backdrop-blur-sm border border-border-color">
            {navLinks.map((link) => (
              <a
                key={link.label}
                href={link.href}
                className="group flex items-center gap-1.5 px-4 py-2 rounded-xl text-sm font-medium text-text-secondary
                           transition-all duration-300 hover:text-text-primary hover:bg-bg-card-hover"
                id={`nav-${link.label.toLowerCase()}`}
              >
                <span className="text-xs opacity-70 group-hover:opacity-100 transition-all group-hover:scale-125 group-hover:animate-wiggle">
                  {link.emoji}
                </span>
                <span>{link.label}</span>
              </a>
            ))}
          </div>

          {/* Right Side */}
          <div className="flex items-center gap-2">
            {/* Theme Toggle — Kawaii Sun/Moon */}
            <button
              onClick={toggleTheme}
              className="relative w-10 h-10 rounded-xl glass-card flex items-center justify-center
                         transition-all duration-500 hover:scale-110 hover:rotate-12 group overflow-hidden"
              id="theme-toggle"
              aria-label="Toggle theme"
              data-tooltip={theme === "dark" ? "Light Mode ☀️" : "Dark Mode 🌙"}
            >
              <span
                className={`absolute transition-all duration-500 text-lg
                  ${theme === "dark"
                    ? "opacity-100 rotate-0 scale-100"
                    : "opacity-0 rotate-90 scale-50"
                  }`}
              >
                🌙
              </span>
              <span
                className={`absolute transition-all duration-500 text-lg
                  ${theme === "light"
                    ? "opacity-100 rotate-0 scale-100"
                    : "opacity-0 -rotate-90 scale-50"
                  }`}
              >
                ☀️
              </span>
            </button>

            {/* CTA — Scroll to AI Chat */}
            <a
              href="#discover"
              className="hidden sm:flex btn-kawaii text-xs py-2 px-4"
              id="nav-cta"
            >
              <span>Try AI</span>
              <span className="animate-wave">👋</span>
            </a>

            {/* Mobile Menu */}
            <button
              onClick={() => setMobileOpen(!mobileOpen)}
              className="md:hidden w-10 h-10 rounded-xl glass-card flex items-center justify-center
                         text-text-secondary hover:text-text-primary transition-all duration-300"
              id="mobile-menu-btn"
              aria-label="Toggle menu"
            >
              <div className="flex flex-col gap-1.5 w-5">
                <span className={`h-0.5 rounded-full bg-current transition-all duration-300 origin-center
                  ${mobileOpen ? "rotate-45 translate-y-2" : ""}`} />
                <span className={`h-0.5 rounded-full bg-current transition-all duration-300
                  ${mobileOpen ? "opacity-0 scale-0" : ""}`} />
                <span className={`h-0.5 rounded-full bg-current transition-all duration-300 origin-center
                  ${mobileOpen ? "-rotate-45 -translate-y-2" : ""}`} />
              </div>
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu */}
      <div
        className={`md:hidden overflow-hidden transition-all duration-500 ease-[cubic-bezier(0.4,0,0.2,1)]
          ${mobileOpen ? "max-h-[400px] opacity-100" : "max-h-0 opacity-0"}`}
      >
        <div className="px-4 pb-5 pt-3 space-y-1 mx-4 mt-2 rounded-2xl glass">
          {navLinks.map((link, idx) => (
            <a
              key={link.label}
              href={link.href}
              onClick={() => setMobileOpen(false)}
              className="flex items-center gap-3 px-4 py-3 rounded-xl text-sm font-medium text-text-secondary
                         hover:text-text-primary hover:bg-bg-card-hover transition-all duration-300"
              style={{
                animation: mobileOpen ? `slide-up 0.4s ease forwards` : "none",
                animationDelay: `${idx * 0.08}s`,
                opacity: 0,
              }}
            >
              <span className="text-base">{link.emoji}</span>
              <span>{link.label}</span>
            </a>
          ))}
          <div className="pt-2">
            <a
              href="#discover"
              onClick={() => setMobileOpen(false)}
              className="block text-center btn-kawaii w-full justify-center text-sm"
            >
              Try AI Recommendations 👋
            </a>
          </div>
        </div>
      </div>
    </nav>
  );
}
