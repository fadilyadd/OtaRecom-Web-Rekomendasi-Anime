"use client";

import { useState, useEffect, useRef } from "react";
import ReactMarkdown from "react-markdown";

const FLOWISE_API = "http://localhost:3000/api/v1/prediction/49533570-3d36-4851-89b0-a48abb10995b";

const quickPrompts = [
  { text: "Anime mirip Attack on Titan", emoji: "⚔️" },
  { text: "Romance yang bikin nangis", emoji: "😭" },
  { text: "Isekai terbaik 2024", emoji: "🌀" },
  { text: "Anime action keren", emoji: "🔥" },
  { text: "Comedy yang lucu banget", emoji: "🤣" },
  { text: "Dark thriller yang mind-blowing", emoji: "🧠" },
];

export default function AiChat() {
  const [messages, setMessages] = useState([]);
  const [inputValue, setInputValue] = useState("");
  const [isTyping, setIsTyping] = useState(false);
  const [sessionId, setSessionId] = useState("");
  const chatContainerRef = useRef(null);
  const inputRef = useRef(null);

  useEffect(() => {
    setSessionId("session_" + Date.now() + "_" + Math.random().toString(36).slice(2, 9));
  }, []);

  useEffect(() => {
    const timer = setTimeout(() => {
      setMessages([
        {
          role: "ai",
          text: "Halo otaku! 🌸 Aku OtaRecom AI, teman kamu buat cari anime yang pas. Ceritain aja mau nonton apa, atau tanya rekomendasi — aku siap bantu! 🎌✨",
        },
      ]);
    }, 800);
    return () => clearTimeout(timer);
  }, []);

  useEffect(() => {
    var container = chatContainerRef.current;
    if (container) {
      container.scrollTop = container.scrollHeight;
    }
  }, [messages, isTyping]);

  async function sendMessage(text) {
    if (!text.trim() || isTyping) return;

    var userMsg = { role: "user", text: text.trim() };
    setMessages(function (prev) { return [...prev, userMsg]; });
    setInputValue("");
    setIsTyping(true);

    try {
      var response = await fetch(FLOWISE_API, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          question: text.trim(),
          overrideConfig: { sessionId: sessionId },
        }),
      });

      if (!response.ok) {
        throw new Error("API error: " + response.status);
      }

      var data = await response.json();
      var aiText = data.text || data.answer || data.response || "Maaf, aku nggak bisa jawab sekarang 😅";

      setMessages(function (prev) { return [...prev, { role: "ai", text: aiText }]; });
    } catch (error) {
      console.error("Flowise API error:", error);
      setMessages(function (prev) {
        return [...prev, {
          role: "ai",
          text: "Aduh, ada masalah koneksi ke server AI 😅 Pastikan Flowise jalan di localhost:3000 ya!",
        }];
      });
    } finally {
      setIsTyping(false);
    }
  }

  function handleSend() {
    sendMessage(inputValue);
  }

  function handleQuickPrompt(prompt) {
    sendMessage(prompt.text + " " + prompt.emoji);
  }

  function handleReset() {
    setMessages([]);
    setSessionId("session_" + Date.now() + "_" + Math.random().toString(36).slice(2, 9));
    setTimeout(function () {
      setMessages([
        {
          role: "ai",
          text: "Chat direset! 🔄 Halo lagi~ Mau cari anime apa nih? 🌸",
        },
      ]);
    }, 300);
  }

  return (
    <section id="discover" className="relative py-20 sm:py-28">
      <div className="absolute inset-0 pointer-events-none">
        <div
          className="absolute top-0 right-[10%] w-[400px] h-[400px] rounded-full animate-glow"
          style={{ background: "radial-gradient(circle, rgba(183,148,246,0.06), transparent 70%)" }}
        ></div>
        <div
          className="absolute bottom-0 left-[5%] w-[300px] h-[300px] rounded-full animate-glow delay-500"
          style={{ background: "radial-gradient(circle, rgba(92,225,230,0.05), transparent 70%)" }}
        ></div>
      </div>

      <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-10">
          <div className="animate-slide-up" style={{ opacity: 0 }}>
            <span className="cute-badge mb-5 inline-flex">
              <span className="animate-wiggle inline-block">🤖</span>
              <span>AI Recommendation Engine</span>
            </span>
          </div>
          <div className="animate-slide-up delay-200" style={{ opacity: 0 }}>
            <h2 className="section-heading mb-3">
              Chat with <span className="gradient-text">OtaRecom AI</span>
            </h2>
          </div>
          <div className="animate-slide-up delay-300" style={{ opacity: 0 }}>
            <p className="text-text-secondary text-base sm:text-lg max-w-2xl mx-auto">
              Tanya apa aja soal anime — AI kami ngerti selera kamu lebih dari kamu sendiri! 😉
            </p>
          </div>
        </div>

        <div className="max-w-3xl mx-auto animate-slide-up delay-400" style={{ opacity: 0 }}>
          <div className="glass rounded-3xl overflow-hidden neon-lavender animated-border" id="ai-chat-container">

            {/* Chat Header */}
            <div className="flex items-center gap-3 px-5 py-4 border-b border-border-color bg-bg-card/30">
              <div className="relative">
                <div className="w-11 h-11 rounded-2xl bg-gradient-to-br from-sakura to-violet flex items-center justify-center text-xl shadow-lg shadow-sakura/20">
                  🌸
                </div>
                <div className="absolute -bottom-0.5 -right-0.5 w-3.5 h-3.5 bg-mint rounded-full border-2 border-bg-primary flex items-center justify-center">
                  <span className="w-1.5 h-1.5 rounded-full bg-mint animate-pulse"></span>
                </div>
              </div>
              <div className="flex-1">
                <div className="font-bold text-sm flex items-center gap-1.5" style={{ fontFamily: "var(--font-outfit)" }}>
                  OtaRecom AI
                  <span className="text-[9px] font-semibold px-1.5 py-0.5 rounded-md bg-gradient-to-r from-sakura/20 to-violet/20 text-sakura">
                    LIVE
                  </span>
                </div>
                <div className="text-[11px] text-mint font-medium flex items-center gap-1">
                  <span className="w-1.5 h-1.5 rounded-full bg-mint"></span>
                  Powered by Flowise + Llama 3.3
                </div>
              </div>
              <div className="flex items-center gap-1.5">
                <button
                  type="button"
                  onClick={handleReset}
                  className="text-[10px] text-text-muted glass-card rounded-full px-2.5 py-1 flex items-center gap-1 hover:text-text-primary transition-colors cursor-pointer"
                  style={{ transform: "none" }}
                >
                  🔄 Reset
                </button>
                <span
                  className="text-[10px] text-text-muted glass-card rounded-full px-2.5 py-1 flex items-center gap-1"
                  style={{ transform: "none" }}
                >
                  ⚡ AI-Powered
                </span>
              </div>
            </div>

            {/* Messages Area */}
            <div ref={chatContainerRef} className="h-[440px] overflow-y-auto px-5 py-5 space-y-5" id="chat-messages">
              {messages.map(function (msg, idx) {
                return (
                  <div
                    key={idx}
                    className={"flex gap-2.5 " + (msg.role === "user" ? "justify-end" : "justify-start")}
                    style={{
                      animation: (msg.role === "user" ? "slide-in-right" : "slide-in-left") + " 0.5s cubic-bezier(0.4,0,0.2,1) forwards",
                    }}
                  >
                    {msg.role === "ai" && (
                      <div className="shrink-0 w-8 h-8 rounded-xl bg-gradient-to-br from-sakura to-violet flex items-center justify-center text-sm mt-1 shadow-md shadow-sakura/10">
                        🌸
                      </div>
                    )}
                    <div
                      className={"max-w-[80%] " + (msg.role === "user"
                        ? "rounded-2xl rounded-br-sm bg-gradient-to-r from-sakura to-violet text-white px-4 py-3 shadow-lg shadow-sakura/15"
                        : "glass-card rounded-2xl rounded-bl-sm px-4 py-3"
                      )}
                    >
                      {msg.role === "ai" ? (
                        <div className="text-sm leading-relaxed prose-chat">
                          <ReactMarkdown>{msg.text}</ReactMarkdown>
                        </div>
                      ) : (
                        <p className="text-sm leading-relaxed whitespace-pre-wrap">{msg.text}</p>
                      )}
                    </div>
                    {msg.role === "user" && (
                      <div className="shrink-0 w-8 h-8 rounded-xl bg-bg-card flex items-center justify-center text-sm mt-1 border border-border-color">
                        🧑‍💻
                      </div>
                    )}
                  </div>
                );
              })}

              {isTyping && (
                <div className="flex gap-2.5 justify-start animate-slide-up" style={{ animationDuration: "0.3s" }}>
                  <div className="shrink-0 w-8 h-8 rounded-xl bg-gradient-to-br from-sakura to-violet flex items-center justify-center text-sm shadow-md shadow-sakura/10">
                    🌸
                  </div>
                  <div className="glass-card rounded-2xl rounded-bl-sm px-4 py-3">
                    <div className="flex items-center gap-2">
                      <span className="w-2 h-2 rounded-full bg-gradient-to-r from-sakura to-lavender" style={{ animation: "typing-bounce 1.4s ease-in-out infinite", animationDelay: "0s" }}></span>
                      <span className="w-2 h-2 rounded-full bg-gradient-to-r from-sakura to-lavender" style={{ animation: "typing-bounce 1.4s ease-in-out infinite", animationDelay: "0.2s" }}></span>
                      <span className="w-2 h-2 rounded-full bg-gradient-to-r from-sakura to-lavender" style={{ animation: "typing-bounce 1.4s ease-in-out infinite", animationDelay: "0.4s" }}></span>
                      <span className="text-[10px] text-text-muted ml-1">mikirin rekomendasi...</span>
                    </div>
                  </div>
                </div>
              )}
            </div>

            {/* Quick Prompts */}
            <div className="px-5 pb-2">
              <div className="flex gap-2 overflow-x-auto no-scrollbar pb-2">
                {quickPrompts.map(function (p) {
                  return (
                    <button
                      key={p.text}
                      type="button"
                      onClick={function () { handleQuickPrompt(p); }}
                      disabled={isTyping}
                      className="shrink-0 text-[11px] font-semibold glass-card rounded-full px-3 py-1.5 text-text-secondary hover:text-text-primary hover:neon-sakura transition-all duration-300 hover:scale-105 flex items-center gap-1.5 disabled:opacity-40 disabled:hover:scale-100"
                    >
                      <span className="text-sm">{p.emoji}</span>
                      <span>{p.text}</span>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Input */}
            <div className="px-5 pb-5">
              <form
                onSubmit={function (e) { e.preventDefault(); handleSend(); }}
                className="flex items-center gap-2 rounded-2xl px-4 py-2.5 border border-border-color bg-bg-card backdrop-blur-sm focus-within:neon-sakura transition-all duration-300"
                style={{ transform: "none" }}
              >
                <span className="text-lg shrink-0">💬</span>
                <input
                  ref={inputRef}
                  type="text"
                  value={inputValue}
                  onChange={function (e) { setInputValue(e.target.value); }}
                  placeholder="Tanya soal anime apa aja..."
                  className="flex-1 bg-transparent text-sm text-text-primary placeholder-text-muted outline-none py-1"
                  id="chat-input"
                  disabled={isTyping}
                />
                <button
                  type="submit"
                  disabled={!inputValue.trim() || isTyping}
                  className="shrink-0 w-9 h-9 rounded-xl bg-gradient-to-r from-sakura to-violet flex items-center justify-center text-white shadow-lg shadow-sakura/20 transition-all duration-300 hover:scale-110 hover:shadow-sakura/30 disabled:opacity-30 disabled:hover:scale-100 disabled:shadow-none"
                  id="chat-send-btn"
                >
                  <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={2.5} stroke="currentColor" className="w-4 h-4">
                    <path strokeLinecap="round" strokeLinejoin="round" d="M6 12 3.269 3.125A59.769 59.769 0 0 1 21.485 12 59.768 59.768 0 0 1 3.27 20.875L5.999 12Zm0 0h7.5" />
                  </svg>
                </button>
              </form>
            </div>

          </div>
        </div>
      </div>
    </section>
  );
}
