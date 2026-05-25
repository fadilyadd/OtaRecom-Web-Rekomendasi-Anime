import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import AiChat from "./components/AiChat";
import TrendingAnime from "./components/TrendingAnime";
import GenreExplorer from "./components/GenreExplorer";
import Footer from "./components/Footer";
import ScrollProgress from "./components/ScrollProgress";
import ScrollToTop from "./components/ScrollToTop";
import KawaiiMascot from "./components/KawaiiMascot";

export default function Home() {
  return (
    <>
      <ScrollProgress />
      <Navbar />
      <main>
        <Hero />
        <AiChat />
        <TrendingAnime />
        <GenreExplorer />
      </main>
      <Footer />
      <ScrollToTop />
      <KawaiiMascot />
    </>
  );
}
