import { Inter, Outfit } from "next/font/google";
import "./globals.css";
import ThemeProvider from "./components/ThemeProvider";
import FlowiseChatbot from "./components/FlowiseChatbot";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  display: "swap",
});

const outfit = Outfit({
  variable: "--font-outfit",
  subsets: ["latin"],
  display: "swap",
});

export const metadata = {
  title: "OtaRecom — AI Anime Recommendations ✨",
  description:
    "Discover your next anime obsession with OtaRecom, a cute AI-powered anime recommendation engine. Get personalized suggestions, explore trending titles, and dive into every genre.",
  keywords: [
    "anime",
    "recommendations",
    "AI",
    "otaku",
    "manga",
    "streaming",
    "OtaRecom",
  ],
  openGraph: {
    title: "OtaRecom — AI Anime Recommendations ✨",
    description:
      "Discover your next anime obsession with cute AI-powered recommendations.",
    type: "website",
  },
};

export default function RootLayout({ children }) {
  return (
    <html
      lang="en"
      data-theme="dark"
      className={`${inter.variable} ${outfit.variable}`}
    >
      <body className="min-h-screen antialiased">
        <ThemeProvider>{children}</ThemeProvider>
        <FlowiseChatbot />
      </body>
    </html>
  );
}
