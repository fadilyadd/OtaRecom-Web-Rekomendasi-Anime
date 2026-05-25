"use client";

import { useState } from "react";

const messages = [
  "Need anime recs? Ask me! 🌸",
  "What genre do you like? 🎌",
  "I know 10,000+ anime! ✨",
  "Try the AI chat above! 🤖",
  "Konnichiwa~ 💖",
];

export default function KawaiiMascot() {
  const [expanded, setExpanded] = useState(false);
  const [msgIdx, setMsgIdx] = useState(0);

  const handleClick = () => {
    if (expanded) {
      setMsgIdx((p) => (p + 1) % messages.length);
    }
    setExpanded(true);
  };

  return (
    <div className="fixed bottom-6 left-6 z-50 flex flex-col items-start gap-2" id="kawaii-mascot">
      {/* Speech Bubble */}
      <div
        className={`glass-card rounded-2xl rounded-bl-sm px-4 py-3 max-w-[200px]
                    transition-all duration-500 origin-bottom-left
                    ${expanded
                      ? "opacity-100 scale-100 translate-y-0"
                      : "opacity-0 scale-75 translate-y-2 pointer-events-none"
                    }`}
      >
        <p className="text-xs font-semibold text-text-primary leading-relaxed">
          {messages[msgIdx]}
        </p>
        <div className="absolute -bottom-1.5 left-4 w-3 h-3 glass-card rotate-45 border-t-0 border-l-0" />
      </div>

      {/* Mascot Button */}
      <button
        onClick={handleClick}
        className="w-14 h-14 rounded-2xl bg-gradient-to-br from-sakura to-violet
                   flex items-center justify-center text-2xl shadow-xl shadow-sakura/30
                   transition-all duration-500 hover:scale-110 hover:rotate-6
                   active:scale-95 animate-float"
        aria-label="Chat with mascot"
      >
        🌸
      </button>
    </div>
  );
}
