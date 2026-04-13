'use client';
import Link from 'next/link';
import Image from 'next/image';
import { useState } from 'react';

const GRADIENTS = [
  'from-red-950 via-rose-900 to-rose-800',
  'from-blue-950 via-indigo-900 to-indigo-800',
  'from-emerald-950 via-teal-900 to-teal-800',
  'from-violet-950 via-purple-900 to-purple-800',
  'from-orange-950 via-amber-900 to-amber-800',
  'from-cyan-950 via-sky-900 to-sky-800',
  'from-pink-950 via-fuchsia-900 to-fuchsia-800',
  'from-lime-950 via-green-900 to-green-800',
];

export default function MovieCard({ movie }) {
  const gradient = GRADIENTS[movie.id % GRADIENTS.length];
  const imdbColor = movie.imdb >= 7 ? 'text-yellow-400' : movie.imdb >= 5 ? 'text-orange-400' : 'text-red-400';

  const [posterSrc, setPosterSrc] = useState(`/posters/${movie.id}.jpg`);
  const [posterFailed, setPosterFailed] = useState(false);

  function handleImageError() {
    if (posterSrc.endsWith('.jpg')) {
      setPosterSrc(`/posters/${movie.id}.jpeg`);
    } else {
      setPosterFailed(true);
    }
  }

  return (
    <Link href={`/movies/${movie.id}`}>
      <div className="group relative rounded-xl overflow-hidden cursor-pointer aspect-[2/3] shadow-lg hover:shadow-2xl hover:shadow-black/60 transition-all duration-300 hover:-translate-y-1">

        {!posterFailed ? (
          <>
            {/* Blurred background fill */}
            <Image
              src={posterSrc}
              alt=""
              fill
              className="object-cover scale-110 blur-xl brightness-50"
              sizes="(max-width: 640px) 50vw, (max-width: 1024px) 33vw, 20vw"
              aria-hidden="true"
              onError={handleImageError}
            />
            {/* Actual poster — object-contain so full image is visible */}
            <Image
              src={posterSrc}
              alt={movie.title}
              fill
              className="object-contain transition-transform duration-500 group-hover:scale-105 relative z-10"
              sizes="(max-width: 640px) 50vw, (max-width: 1024px) 33vw, 20vw"
              onError={handleImageError}
            />
          </>
        ) : (
          <div className={`w-full h-full bg-gradient-to-b ${gradient} flex flex-col items-center justify-center p-4`}>
            <span className="text-5xl mb-3 select-none">🎬</span>
            <span className="text-white font-bold text-center text-sm leading-snug">{movie.title}</span>
          </div>
        )}

        {/* Top badges */}
        <div className="absolute top-2.5 right-2.5 bg-black/70 backdrop-blur-sm rounded-md px-2 py-1 text-xs font-bold z-20">
          <span className={imdbColor}>⭐ {movie.imdb}</span>
        </div>
        {movie.local && (
          <div className="absolute top-2.5 left-2.5 bg-emerald-600/90 backdrop-blur-sm rounded-md px-2 py-1 text-xs font-bold text-white z-20">
            Yerli
          </div>
        )}

        {/* Bottom overlay */}
        <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black via-black/70 to-transparent pt-10 pb-3 px-3 z-20 translate-y-1 group-hover:translate-y-0 transition-transform duration-300">
          <h3 className="text-white font-semibold text-sm leading-tight mb-1.5 line-clamp-2">{movie.title}</h3>
          <div className="flex flex-wrap gap-1 mb-1.5">
            {movie.genres?.slice(0, 2).map((g) => (
              <span key={g.id} className="bg-white/15 text-white/90 text-xs px-2 py-0.5 rounded-full">
                {g.title}
              </span>
            ))}
          </div>
          <div className="flex items-center justify-between text-xs text-zinc-400">
            <span>⏱ {movie.duration} dəq</span>
            {movie.studio && <span className="truncate ml-2">{movie.studio.title}</span>}
          </div>
        </div>

      </div>
    </Link>
  );
}
