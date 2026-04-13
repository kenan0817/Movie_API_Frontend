'use client';

import Link from 'next/link';

export default function MovieTrailer({ movieTitle, trailer }) {
  if (!trailer) {
    return null;
  }

  const embedUrl = `https://www.youtube-nocookie.com/embed/${trailer.youtubeId}?rel=0&modestbranding=1`;

  return (
    <section className="mt-8">
      <div className="overflow-hidden rounded-[2rem] border border-red-500/20 bg-[linear-gradient(180deg,rgba(24,24,27,0.95),rgba(9,9,11,0.98))] shadow-[0_24px_80px_rgba(0,0,0,0.35)]">
        <div className="flex flex-col gap-4 border-b border-white/10 px-6 py-6 sm:flex-row sm:items-end sm:justify-between lg:px-8">
          <div>
            <div className="mb-3 flex flex-wrap items-center gap-2">
              <span className="rounded-full border border-red-500/30 bg-red-500/10 px-3 py-1 text-xs font-semibold uppercase tracking-[0.28em] text-red-200">
                Trailer
              </span>
              <span className="rounded-full border border-white/10 bg-white/5 px-3 py-1 text-xs text-zinc-300">
                YouTube Embed
              </span>
            </div>
            <h2 className="text-2xl font-bold text-white sm:text-3xl">Watch {movieTitle}</h2>
            <p className="mt-2 max-w-2xl text-sm text-zinc-400 sm:text-base">
              Film detail sehifesinden birbasa baxis ucun trailer burada acilir.
            </p>
          </div>

          <Link
            href={trailer.sourceUrl}
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center justify-center rounded-full border border-white/10 bg-white/5 px-4 py-2 text-sm font-medium text-white transition hover:border-red-400/50 hover:bg-red-500/10"
          >
            YouTube-da ac
          </Link>
        </div>

        <div className="p-4 sm:p-6 lg:p-8">
          <div className="relative overflow-hidden rounded-[1.5rem] border border-white/10 bg-black shadow-[0_20px_60px_rgba(0,0,0,0.45)]">
            <div className="pointer-events-none absolute inset-0 z-10 bg-[radial-gradient(circle_at_top,rgba(255,255,255,0.08),transparent_28%),linear-gradient(180deg,transparent,rgba(0,0,0,0.08))]" />
            <div className="aspect-video">
              <iframe
                src={embedUrl}
                title={`${movieTitle} trailer`}
                className="h-full w-full"
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                referrerPolicy="strict-origin-when-cross-origin"
                allowFullScreen
              />
            </div>
          </div>

          <div className="mt-4 flex flex-wrap items-center gap-3 text-sm text-zinc-400">
            <span className="rounded-full border border-white/10 bg-white/5 px-3 py-1">
              {trailer.label}
            </span>
            <span className="rounded-full border border-white/10 bg-white/5 px-3 py-1">
              Source: YouTube
            </span>
          </div>
        </div>
      </div>
    </section>
  );
}
