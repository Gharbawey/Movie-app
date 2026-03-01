import { useEffect, useState } from "react";
import Footer from "../../components/Footer/Footer";
import Navbar from "../../components/Navbar/Navbar";
import Loading from "../../components/Loading/Loading";
import MovieCard from "../../components/MovieCard/MovieCard";
import "./Home.css";

// daa370600357602b47eb27db1348f315
// https://api.themoviedb.org/3/trending/movie/week?api_key=daa370600357602b47eb27db1348f315
export default function Home() {
  const [trendingMovies, setTrendingMovies] = useState(null);
  async function getTrendingMovie() {
    const response = await fetch(
      `https://api.themoviedb.org/3/trending/movie/week?api_key=daa370600357602b47eb27db1348f315`
    );
    const data = await response.json();
    setTrendingMovies(data.results);
  }
  useEffect(() => {
    getTrendingMovie();
  }, []);
  return (
    <>
      <Navbar />
      {trendingMovies !== null ? (
        <section className="py-3">
          <div className="container pt-3">
            <div className="row g-4">
              {trendingMovies.map((movie) => (
                <MovieCard movieDetails={movie} key={movie.id} />
              ))}
            </div>
          </div>
        </section>
      ) : (
        <Loading />
      )}
      <Footer />
    </>
  );
}
