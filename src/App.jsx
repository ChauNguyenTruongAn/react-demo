import { useEffect, useState } from "react";
import Search from "./components/Search";
import Spinner from "./components/Spinner";
import MovieCard from "./components/MovieCard";
import { useDebounce } from "react-use";
import { updatedSearchCount } from "./appwrite";

const API_BASE_URL = "https://api.themoviedb.org/3";

const API_KEY = import.meta.env.VITE_TMDB_API_KEY;

const API_OPTIONS = {
  method: "GET",
  headers: { accept: "application/json", Authorization: `Bearer ${API_KEY}` },
};

const App = () => {
  const [searchTerm, setSearchTerm] = useState("Batman");
  const [error, setError] = useState("");
  const [movieList, setMovieList] = useState([]);
  const [isLoading, setIsLoading] = useState(false);
  const [debounceSearchTerm, setDebounceSearchTerm] = useState("");
  useDebounce(
    () => {
      setDebounceSearchTerm(searchTerm);
    },
    500,
    [searchTerm]
  );
  const fetchMovie = async (query = "") => {
    setIsLoading(true);
    setError("");
    try {
      const endpoint = query
        ? `${API_BASE_URL}/search/movie?query=${encodeURIComponent(query)}`
        : `${API_BASE_URL}/discover/movie?sort_by=popularity.desc`;
      const response = await fetch(endpoint, API_OPTIONS);
      if (!response.ok) {
        throw new Error("Error to fetch movies");
      }

      const data = await response.json();

      if (data.Response === "false") {
        setError(data.error || "Failed to fetch movies");
        setMovieList([]);
        return;
      }

      setMovieList(data.results || []);

      if (query && data.results.length > 0) {
        await updatedSearchCount(query, data.results[0]);
      }
    } catch (error) {
      setError("Error fetching movies. Please try again later.");
      setMovieList([]);
      console.error(`Error movie fetching error: ${error}`);
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    fetchMovie(debounceSearchTerm);
  }, [debounceSearchTerm]);

  console.log(movieList);

  return (
    <main>
      <div className="pattern" />

      <div className="wrapper">
        <header>
          <img src="./hero-img.png" alt="Banner" />
          <h1>
            Find <span className="text-gradient">Movies</span> You'll Enjoy
            Without the Hassle
          </h1>
          <Search searchTerm={searchTerm} setSearchTerm={setSearchTerm} />
        </header>
        <section className="trending">
          <ul>
            {movieList.map((movie, i) => (
              <li key={movie.id}>
                <p>{i + 1}</p>
                <img
                  src={
                    movie.poster_path
                      ? `https://image.tmdb.org/t/p/w500/${movie.poster_path}`
                      : "./no-movie.png"
                  }
                  alt={movie.title}
                />
              </li>
            ))}
          </ul>
        </section>
        <section className="all-movies">
          <h2 className="mt-[40px]">All Movies</h2>
          {isLoading ? (
            <Spinner />
          ) : error ? (
            <p className="text-red-500">{error}</p>
          ) : (
            <ul>
              {movieList.map((movie) => (
                <MovieCard key={movie.id} movie={movie} />
              ))}
            </ul>
          )}
          {error && <p className="text-red-500">{error}</p>}
        </section>
      </div>
    </main>
  );
};

export default App;

// import { useEffect, useState } from "react";

// const Card = ({ title, rating, isCool, actors }) => {
//   const [count, setCount] = useState(0);
//   const [hasLiked, setHasLiked] = useState(false);
//   useEffect(() => {
//     console.log(`${title} has been liked: ${hasLiked}`);
//   }, [hasLiked]);
//   return (
//     <div className="card" onClick={() => setCount((prev) => prev + 1)}>
//       <h2>
//         {title} - {count}
//       </h2>
//       <button
//         className="button"
//         onClick={() => {
//           setHasLiked(!hasLiked);
//         }}
//       >
//         {hasLiked ? "❤️" : "🤍"}
//       </button>
//     </div>
//   );
// };

// const App = () => {
//   return (
//     <>
//       <div className="card-container">
//         <Card title="Start War" rating="5" isCool="true" />
//         <Card title="Avatar" rating="5" isCool="true" />
//         <Card title="The Lion King" rating="5" isCool="false" />
//       </div>
//     </>
//   );
// };

// export default App;
