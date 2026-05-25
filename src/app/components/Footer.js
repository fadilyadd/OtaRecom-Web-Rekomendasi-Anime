"use client";

export default function Footer() {
  const year = new Date().getFullYear();

  const footerLinks = [
    {
      title: "Explore",
      links: [
        { label: "Home", href: "#home", emoji: "🏠" },
        { label: "AI Chat", href: "#discover", emoji: "🤖" },
        { label: "Trending", href: "#trending", emoji: "🔥" },
        { label: "Genres", href: "#genres", emoji: "🎨" },
      ],
    },
    {
      title: "Resources",
      links: [
        { label: "API Docs", href: "#", emoji: "📄" },
        { label: "Blog", href: "#", emoji: "✍️" },
        { label: "Community", href: "#", emoji: "🌐" },
        { label: "Support", href: "#", emoji: "💬" },
      ],
    },
  ];

  const socialLinks = [
    { label: "Twitter", icon: "𝕏", color: "hover:text-sky-blue" },
    { label: "Discord", icon: "💬", color: "hover:text-lavender" },
    { label: "GitHub", icon: "🐙", color: "hover:text-mint" },
    { label: "Reddit", icon: "🔴", color: "hover:text-coral" },
  ];

  return (
    <footer className="relative pt-20 pb-8 border-t border-border-color" id="footer">
      {/* BG */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden">
        <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-[800px] h-[400px] rounded-full"
          style={{ background: "radial-gradient(ellipse, rgba(255,107,157,0.03), transparent 70%)" }} />
      </div>

      <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-10 lg:gap-8 mb-14">
          {/* Brand */}
          <div className="sm:col-span-2 lg:col-span-1 space-y-5">
            <div className="flex items-center gap-2.5">
              <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-sakura to-violet flex items-center justify-center text-lg shadow-lg shadow-sakura/20">
                🌸
              </div>
              <div>
                <div className="text-lg font-extrabold gradient-text" style={{ fontFamily: "var(--font-outfit)" }}>
                  OtaRecom
                </div>
                <div className="text-[9px] text-text-muted uppercase tracking-widest font-medium">AI Anime Engine</div>
              </div>
            </div>
            <p className="text-sm text-text-secondary leading-relaxed max-w-xs">
              Your kawaii AI companion for anime discovery. Find your next obsession with smart, personalized recommendations! 💖
            </p>
            {/* Socials */}
            <div className="flex items-center gap-2">
              {socialLinks.map((s) => (
                <a key={s.label} href="#"
                  className={`w-10 h-10 rounded-xl glass-card flex items-center justify-center text-sm
                             text-text-secondary ${s.color} transition-all duration-300 hover:scale-110 hover:neon-sakura`}
                  aria-label={s.label} id={`footer-${s.label.toLowerCase()}`}>
                  {s.icon}
                </a>
              ))}
            </div>
          </div>

          {/* Link Columns */}
          {footerLinks.map((col) => (
            <div key={col.title} className="space-y-4">
              <h4 className="text-xs font-bold uppercase tracking-[0.15em] text-text-muted"
                style={{ fontFamily: "var(--font-outfit)" }}>
                {col.title}
              </h4>
              <div className="space-y-2">
                {col.links.map((link) => (
                  <a key={link.label} href={link.href}
                    className="group flex items-center gap-2 text-sm text-text-secondary hover:text-sakura transition-all duration-300">
                    <span className="text-xs opacity-60 group-hover:opacity-100 group-hover:scale-125 transition-all">
                      {link.emoji}
                    </span>
                    <span>{link.label}</span>
                  </a>
                ))}
              </div>
            </div>
          ))}

          {/* Newsletter */}
          <div className="space-y-4">
            <h4 className="text-xs font-bold uppercase tracking-[0.15em] text-text-muted"
              style={{ fontFamily: "var(--font-outfit)" }}>
              Stay Updated
            </h4>
            <p className="text-sm text-text-secondary">
              Get weekly anime picks and AI recommendations 📬
            </p>
            <div className="space-y-2">
              <input
                type="email"
                placeholder="your@email.com"
                className="w-full bg-bg-input rounded-xl px-4 py-3 text-sm text-text-primary
                           placeholder-text-muted outline-none border border-border-color
                           focus:border-sakura/50 focus:neon-sakura transition-all duration-300"
                id="footer-email-input"
              />
              <button className="btn-kawaii w-full justify-center text-sm py-2.5" id="footer-subscribe-btn">
                Subscribe 💌
              </button>
            </div>
          </div>
        </div>

        {/* Kawaii Divider */}
        <div className="flex items-center gap-4 mb-6">
          <div className="flex-1 h-px bg-gradient-to-r from-transparent via-border-color to-transparent" />
          <div className="flex gap-2">
            {["🌸", "✨", "💖", "✨", "🌸"].map((e, i) => (
              <span key={i} className="text-xs animate-sparkle" style={{ animationDelay: `${i * 0.4}s` }}>
                {e}
              </span>
            ))}
          </div>
          <div className="flex-1 h-px bg-gradient-to-r from-transparent via-border-color to-transparent" />
        </div>

        {/* Bottom */}
        <div className="flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-text-muted">
          <p>© {year} OtaRecom. Made with 💖 for anime lovers worldwide.</p>
          <div className="flex items-center gap-4">
            <a href="#" className="hover:text-sakura transition-colors">Privacy</a>
            <a href="#" className="hover:text-sakura transition-colors">Terms</a>
            <a href="#" className="hover:text-sakura transition-colors">Contact</a>
          </div>
        </div>
      </div>
    </footer>
  );
}
