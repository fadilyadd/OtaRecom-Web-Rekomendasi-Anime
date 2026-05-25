"use client";

import { useEffect, useState } from "react";

export default function ScrollToTop() {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const handleScroll = () => setVisible(window.scrollY > 400);
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const scrollUp = () => window.scrollTo({ top: 0, behavior: "smooth" });

  return (
    <button
      onClick={scrollUp}
      className={`fixed bottom-6 right-6 z-50 w-12 h-12 rounded-2xl
                  bg-gradient-to-br from-sakura to-violet text-white
                  flex items-center justify-center shadow-lg shadow-sakura/30
                  transition-all duration-500
                  ${visible
                    ? "opacity-100 translate-y-0 scale-100"
                    : "opacity-0 translate-y-4 scale-75 pointer-events-none"
                  }
                  hover:scale-110 hover:shadow-xl hover:shadow-sakura/40
                  active:scale-95`}
      id="scroll-to-top"
      aria-label="Scroll to top"
    >
      <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={2.5} stroke="currentColor" className="w-5 h-5">
        <path strokeLinecap="round" strokeLinejoin="round" d="M4.5 10.5 12 3m0 0 7.5 7.5M12 3v18" />
      </svg>
      {/* Pulse effect */}
      <span className="absolute inset-0 rounded-2xl border-2 border-sakura animate-[pulse-ring_2s_ease-out_infinite] pointer-events-none" />
    </button>
  );
}
