'use client';

import { useEffect, useState } from 'react';
import { useParams, useRouter } from 'next/navigation';
import Link from 'next/link';
import Image from 'next/image';
import { apiFetch } from '../../../lib/api';
import MovieTrailer from '../../../components/MovieTrailer';
import { getMovieTrailer } from '../../../lib/movieTrailers';

const GRADIENTS = [
  'from-red-950 to-rose-900',
  'from-blue-950 to-indigo-900',
  'from-emerald-950 to-teal-900',
  'from-violet-950 to-purple-900',
  'from-orange-950 to-amber-900',
  'from-cyan-950 to-sky-900',
  'from-pink-950 to-fuchsia-900',
  'from-lime-950 to-green-900',
];

const API_BASE_URL = 'http://localhost:8000';

function normalizeImageUrl(src) {
  if (!src) {
    return null;
  }

  if (src.startsWith('http://') || src.startsWith('https://')) {
    return src;
  }

  if (src.startsWith('/')) {
    return `${API_BASE_URL}${src}`;
  }

  return `${API_BASE_URL}/${src}`;
}

export default function MovieDetailPage() {
  const { id } = useParams();
  const router = useRouter();
  const [movie, setMovie] = useState(null);
  const [loading, setLoading] = useState(true);
  const [posterIndex, setPosterIndex] = useState(0);
  const [posterFailed, setPosterFailed] = useState(false);
  const [backdropFailed, setBackdropFailed] = useState(false);

  useEffect(() => {
    setLoading(true);
    setPosterIndex(0);
    setPosterFailed(false);
    setBackdropFailed(false);

    async function fetchMovie() {
      const res = await apiFetch(`/api/movie-list/${id}/`);

      if (res.ok) {
        const data = await res.json();
        setMovie(data);
      } else {
        setMovie(null);
      }

      setLoading(false);
    }

    fetchMovie();
  }, [id]);

  if (loading) {
    return (
      <div className="flex h-64 items-center justify-center text-lg text-zinc-400 animate-pulse">
        Yuklenir...
      </div>
    );
  }

  if (!movie) {
    return (
      <div className="py-20 text-center text-zinc-500">
        Film tapilmadi.{' '}
        <Link href="/movies" className="text-red-400 underline">
          Geri qayit
        </Link>
      </div>
    );
  }

  const gradient = GRADIENTS[movie.id % GRADIENTS.length];
  const imdbColor =
    movie.imdb >= 7 ? 'text-yellow-400' : movie.imdb >= 5 ? 'text-orange-400' : 'text-red-400';
  const movieImageSrc = normalizeImageUrl(movie.movie_images?.[0]?.image);
  const posterSources = [`/posters/${id}.jpg`, `/posters/${id}.jpeg`, movieImageSrc].filter(Boolean);
  const posterSrc = posterSources[posterIndex] ?? null;
  const trailer = getMovieTrailer(movie.title);

  function handlePosterError() {
    if (posterIndex < posterSources.length - 1) {
      setPosterIndex((currentIndex) => currentIndex + 1);
      return;
    }

    setPosterFailed(true);
  }

  return (
    <div className="mx-auto max-w-5xl">
      <button
        onClick={() => router.back()}
        className="group mb-6 flex items-center gap-2 text-sm text-zinc-400 transition hover:text-white"
      >
        <span className="transition-transform duration-200 group-hover:-translate-x-1">←</span>
        Geri
      </button>

      <div className="relative mb-6 overflow-hidden rounded-[2rem] border border-white/10 shadow-[0_35px_120px_rgba(0,0,0,0.45)]">
        <div className="absolute inset-0 z-0">
          <div className={`absolute inset-0 bg-gradient-to-br ${gradient}`} />
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_top,rgba(255,255,255,0.14),transparent_32%),radial-gradient(circle_at_bottom_left,rgba(244,63,94,0.16),transparent_34%),radial-gradient(circle_at_right,rgba(15,23,42,0.42),transparent_38%)]" />
          {movieImageSrc && !backdropFailed && (
            <Image
              src={movieImageSrc}
              alt=""
              fill
              sizes="100vw"
              className="object-cover scale-110 blur-3xl saturate-150 opacity-30"
              onError={() => setBackdropFailed(true)}
              aria-hidden="true"
            />
          )}
          <div className="absolute inset-0 bg-[linear-gradient(135deg,rgba(9,9,11,0.12),rgba(9,9,11,0.7)_58%,rgba(9,9,11,0.92))]" />
          <div className="absolute inset-0 shadow-[inset_0_0_140px_rgba(0,0,0,0.52)]" />
        </div>

        <div className="relative z-10 flex flex-col gap-8 p-6 sm:flex-row sm:p-8 lg:p-10">
          <div className="mx-auto flex-shrink-0 sm:mx-0">
            <div className="relative">
              <div className={`absolute -inset-3 rounded-[2rem] bg-gradient-to-br ${gradient} opacity-40 blur-2xl`} />
              <div className="relative h-72 w-48 rounded-[1.75rem] border border-white/10 bg-zinc-950/70 p-3 shadow-[0_30px_80px_rgba(0,0,0,0.55)] backdrop-blur-xl sm:h-80 sm:w-52">
                <div className="relative h-full overflow-hidden rounded-[1.15rem] bg-zinc-900 ring-1 ring-white/10">
                  {!posterFailed && posterSrc ? (
                    <Image
                      src={posterSrc}
                      alt={movie.title}
                      fill
                      sizes="208px"
                      className="object-cover"
                      onError={handlePosterError}
                    />
                  ) : (
                    <div className={`flex h-full flex-col justify-between bg-gradient-to-b ${gradient} p-4 text-left`}>
                      <div className="flex items-center justify-between text-xs text-white/80">
                        <span className="rounded-full border border-white/15 bg-black/20 px-2.5 py-1">
                          KinoApp
                        </span>
                        <span className={`font-semibold ${imdbColor}`}>IMDb {movie.imdb}</span>
                      </div>

                      <div>
                        <p className="mb-3 text-xs uppercase tracking-[0.3em] text-white/55">
                          {new Date(movie.release).getFullYear()}
                        </p>
                        <h2 className="text-2xl font-bold leading-tight text-white">{movie.title}</h2>

                        <div className="mt-4 flex flex-wrap gap-2">
                          {movie.genres?.slice(0, 2).map((genre) => (
                            <span
                              key={genre.id}
                              className="rounded-full border border-white/15 bg-black/20 px-3 py-1 text-xs text-white/80"
                            >
                              {genre.title}
                            </span>
                          ))}
                        </div>
                      </div>
                    </div>
                  )}
                </div>
              </div>
            </div>
          </div>

          <div className="flex flex-col justify-end gap-4 py-2 text-center sm:text-left">
            <div className="space-y-2">
              <p className="text-xs uppercase tracking-[0.35em] text-white/55">Cinematic Detail</p>
              <div className="mx-auto h-px w-24 bg-white/15 sm:mx-0" />
            </div>

            {movie.local && (
              <span className="mx-auto inline-block w-fit rounded-full bg-emerald-600/90 px-3 py-1 text-xs font-semibold text-white shadow-lg shadow-emerald-950/40 sm:mx-0">
                Yerli Film
              </span>
            )}

            <h1 className="max-w-2xl text-3xl font-bold leading-tight text-white sm:text-4xl lg:text-5xl">
              {movie.title}
            </h1>

            <div className="flex flex-wrap items-center justify-center gap-3 text-sm sm:justify-start">
              <span className={`flex items-center gap-1.5 text-base font-bold ${imdbColor}`}>
                ★ {movie.imdb} <span className="text-xs font-normal text-zinc-400">IMDb</span>
              </span>
              <span className="text-zinc-400">·</span>
              <span className="text-zinc-300">⏱ {movie.duration} deq</span>
              <span className="text-zinc-400">·</span>
              <span className="text-zinc-300">📅 {movie.release}</span>
            </div>

            <div className="flex flex-wrap justify-center gap-2 sm:justify-start">
              {movie.genres?.map((genre) => (
                <span
                  key={genre.id}
                  className="cursor-default rounded-full border border-white/10 bg-white/10 px-4 py-1.5 text-sm text-white backdrop-blur-sm transition hover:bg-white/15"
                >
                  {genre.title}
                  {genre.for_kids && <span className="ml-1.5 text-xs text-yellow-400">Kid</span>}
                </span>
              ))}
            </div>

            {movie.studio && (
              <div className="flex flex-wrap items-center justify-center gap-3 text-sm text-zinc-300 sm:justify-start">
                <span>
                  Studio <span className="font-medium text-zinc-100">{movie.studio.title}</span>
                </span>
                <span className="text-zinc-500">·</span>
                <span>
                  Region <span className="capitalize text-zinc-100">{movie.studio.location}</span>
                </span>
              </div>
            )}
          </div>
        </div>
      </div>

      <div className="grid grid-cols-2 gap-4 rounded-2xl border border-zinc-800 bg-zinc-900 p-6 sm:grid-cols-4">
        <div className="rounded-xl bg-zinc-800/50 p-4 text-center">
          <div className={`text-2xl font-bold ${imdbColor}`}>{movie.imdb}</div>
          <div className="mt-1 text-xs text-zinc-500">IMDb Reytinq</div>
        </div>
        <div className="rounded-xl bg-zinc-800/50 p-4 text-center">
          <div className="text-2xl font-bold text-white">
            {movie.duration}
            <span className="ml-1 text-sm font-normal text-zinc-400">deq</span>
          </div>
          <div className="mt-1 text-xs text-zinc-500">Muddet</div>
        </div>
        <div className="rounded-xl bg-zinc-800/50 p-4 text-center">
          <div className="text-2xl font-bold text-white">{new Date(movie.release).getFullYear()}</div>
          <div className="mt-1 text-xs text-zinc-500">Buraxilis ili</div>
        </div>
        <div className="rounded-xl bg-zinc-800/50 p-4 text-center">
          <div className="text-2xl font-bold text-white">{movie.genres?.length ?? 0}</div>
          <div className="mt-1 text-xs text-zinc-500">Janr</div>
        </div>
      </div>

      <MovieTrailer movieTitle={movie.title} trailer={trailer} />
    </div>
  );
}
