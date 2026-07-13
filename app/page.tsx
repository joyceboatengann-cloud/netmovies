import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import MovieRow from "@/components/MovieRow";
import Footer from "@/components/Footer";

export default function Home() {
  return (
    <main className="bg-black text-white min-h-screen">
      <Navbar />
      <Hero />

      <MovieRow title="Trending Now" />
      <MovieRow title="Popular Movies" />
      <MovieRow title="TV Shows" />
      <MovieRow title="Anime" />
      <MovieRow title="Documentaries" />

      <Footer />
    </main>
  );
}
