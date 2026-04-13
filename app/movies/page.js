'use client';
import { useEffect, useState } from 'react';
import { apiFetch } from '../../lib/api';
import MovieCard from '../../components/MovieCard';

export default function MoviesPage() {
  const [movies, setMovies] = useState([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState('');
  const [nextPage, setNextPage] = useState(null);
  const [prevPage, setPrevPage] = useState(null);
  const [currentUrl, setCurrentUrl] = useState('/api/movie-list/');

  async function fetchMovies(url, searchTerm = '') {
    setLoading(true);
    const fullUrl = searchTerm ? `${url}?search=${searchTerm}` : url;
    const res = await apiFetch(fullUrl);
    if (res.ok) {
      const data = await res.json();
      if (data.results) {
        setMovies(data.results);
        setNextPage(data.next ? data.next.replace('http://localhost:8000', '') : null);
        setPrevPage(data.previous ? data.previous.replace('http://localhost:8000', '') : null);
      } else {
        setMovies(data);
        setNextPage(null);
        setPrevPage(null);
      }
    }
    setLoading(false);
  }

  useEffect(() => {
    fetchMovies(currentUrl, search);
  }, []);

  function handleSearch(e) {
    e.preventDefault();
    setCurrentUrl('/api/movie-list/');
    fetchMovies('/api/movie-list/', search);
  }

  function goToPage(url) {
    setCurrentUrl(url);
    fetchMovies(url, search);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }

  return (
    <div>
      {/* Header */}
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-white mb-1">Filmlər</h1>
        <p className="text-zinc-400">Bütün filmləri kəşf et</p>
      </div>

      {/* Search */}
      <form onSubmit={handleSearch} className="mb-8 flex gap-3">
        <input
          type="text"
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          placeholder="Film adı və ya studiya axtar..."
          className="flex-1 bg-zinc-800 border border-zinc-700 rounded-lg px-4 py-3 text-white focus:outline-none focus:border-red-500 transition"
        />
        <button
          type="submit"
          className="bg-red-600 hover:bg-red-700 text-white px-6 py-3 rounded-lg font-semibold transition"
        >
          Axtar
        </button>
      </form>

      {/* Content */}
      {loading ? (
        <div className="flex items-center justify-center h-64">
          <div className="text-zinc-400 text-lg animate-pulse">Yüklənir...</div>
        </div>
      ) : movies.length === 0 ? (
        <div className="text-center text-zinc-500 py-20">
          <span className="text-6xl block mb-4">🎬</span>
          Film tapılmadı.
        </div>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
          {movies.map((movie) => (
            <MovieCard key={movie.id} movie={movie} />
          ))}
        </div>
      )}

      {/* Pagination */}
      {(prevPage || nextPage) && (
        <div className="flex justify-center gap-4 mt-10">
          <button
            onClick={() => prevPage && goToPage(prevPage)}
            disabled={!prevPage}
            className="bg-zinc-800 hover:bg-zinc-700 disabled:opacity-30 text-white px-6 py-2 rounded-lg transition"
          >
            ← Əvvəlki
          </button>
          <button
            onClick={() => nextPage && goToPage(nextPage)}
            disabled={!nextPage}
            className="bg-zinc-800 hover:bg-zinc-700 disabled:opacity-30 text-white px-6 py-2 rounded-lg transition"
          >
            Sonrakı →
          </button>
        </div>
      )}
    </div>
  );
}
