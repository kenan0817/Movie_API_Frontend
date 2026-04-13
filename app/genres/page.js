'use client';
import { useEffect, useState } from 'react';
import { apiFetch } from '../../lib/api';

const COLORS = [
  'border-red-700 bg-red-900/20',
  'border-blue-700 bg-blue-900/20',
  'border-emerald-700 bg-emerald-900/20',
  'border-violet-700 bg-violet-900/20',
  'border-orange-700 bg-orange-900/20',
  'border-cyan-700 bg-cyan-900/20',
  'border-pink-700 bg-pink-900/20',
  'border-yellow-700 bg-yellow-900/20',
];

export default function GenresPage() {
  const [genres, setGenres] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function fetchGenres() {
      const res = await apiFetch('/api/genre-list/');
      if (res.ok) {
        const data = await res.json();
        setGenres(data);
      }
      setLoading(false);
    }
    fetchGenres();
  }, []);

  return (
    <div>
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-white mb-1">Janrlar</h1>
        <p className="text-zinc-400">Bütün film janrları</p>
      </div>

      {loading ? (
        <div className="flex items-center justify-center h-64 text-zinc-400 animate-pulse text-lg">
          Yüklənir...
        </div>
      ) : genres.length === 0 ? (
        <div className="text-center text-zinc-500 py-20">
          <span className="text-6xl block mb-4">🎭</span>
          Janr tapılmadı.
        </div>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-5">
          {genres.map((genre, i) => (
            <div
              key={genre.id}
              className={`border rounded-xl p-6 ${COLORS[i % COLORS.length]} hover:scale-105 transition-transform duration-200`}
            >
              <div className="flex items-start justify-between mb-3">
                <span className="text-3xl">🎭</span>
                {genre.for_kids && (
                  <span className="bg-yellow-800 text-yellow-300 text-xs px-2 py-1 rounded-full">
                    👶 Uşaqlar üçün
                  </span>
                )}
              </div>
              <h3 className="text-white font-bold text-xl mb-2">{genre.title}</h3>
              {genre.movies && genre.movies.length > 0 && (
                <div className="mt-3">
                  <p className="text-zinc-400 text-xs mb-2">Filmlər ({genre.movies.length}):</p>
                  <div className="flex flex-wrap gap-1">
                    {genre.movies.slice(0, 4).map((m, idx) => (
                      <span key={idx} className="text-zinc-300 text-xs bg-zinc-800/60 px-2 py-1 rounded">
                        {m}
                      </span>
                    ))}
                    {genre.movies.length > 4 && (
                      <span className="text-zinc-500 text-xs px-2 py-1">
                        +{genre.movies.length - 4} daha
                      </span>
                    )}
                  </div>
                </div>
              )}
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
