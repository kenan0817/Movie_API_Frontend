'use client';
import { useEffect, useState } from 'react';
import { apiFetch } from '../../lib/api';

const LOCATION_FLAGS = {
  america: '🇺🇸',
  asia: '🌏',
  europa: '🇪🇺',
};

const LOCATION_COLORS = {
  america: 'border-blue-700 bg-blue-900/20',
  asia: 'border-red-700 bg-red-900/20',
  europa: 'border-yellow-700 bg-yellow-900/20',
};

export default function StudiosPage() {
  const [studios, setStudios] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function fetchStudios() {
      const res = await apiFetch('/api/studio-list/');
      if (res.ok) {
        const data = await res.json();
        setStudios(data);
      }
      setLoading(false);
    }
    fetchStudios();
  }, []);

  return (
    <div>
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-white mb-1">Studiyalar</h1>
        <p className="text-zinc-400">Filmləri istehsal edən studiyalar</p>
      </div>

      {loading ? (
        <div className="flex items-center justify-center h-64 text-zinc-400 animate-pulse text-lg">
          Yüklənir...
        </div>
      ) : studios.length === 0 ? (
        <div className="text-center text-zinc-500 py-20">
          <span className="text-6xl block mb-4">🏢</span>
          Studiya tapılmadı.
        </div>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-5">
          {studios.map((studio) => {
            const colorClass = LOCATION_COLORS[studio.location] || 'border-zinc-700 bg-zinc-900/20';
            const flag = LOCATION_FLAGS[studio.location] || '🌍';
            return (
              <div
                key={studio.id}
                className={`border rounded-xl p-6 ${colorClass} hover:scale-105 transition-transform duration-200`}
              >
                <div className="flex items-center gap-3 mb-4">
                  <span className="text-4xl">{flag}</span>
                  <div>
                    <h3 className="text-white font-bold text-lg">{studio.title}</h3>
                    <span className="text-zinc-400 text-sm capitalize">{studio.location}</span>
                  </div>
                </div>

                {studio.movies && studio.movies.length > 0 ? (
                  <div>
                    <p className="text-zinc-400 text-xs mb-2">🎬 Filmlər ({studio.movies.length}):</p>
                    <div className="flex flex-wrap gap-1">
                      {studio.movies.slice(0, 4).map((m, idx) => (
                        <span key={idx} className="text-zinc-300 text-xs bg-zinc-800/60 px-2 py-1 rounded">
                          {m}
                        </span>
                      ))}
                      {studio.movies.length > 4 && (
                        <span className="text-zinc-500 text-xs px-2 py-1">
                          +{studio.movies.length - 4} daha
                        </span>
                      )}
                    </div>
                  </div>
                ) : (
                  <p className="text-zinc-600 text-sm">Film əlavə edilməyib</p>
                )}
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
}
