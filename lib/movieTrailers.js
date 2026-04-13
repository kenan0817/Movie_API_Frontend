const EXCLUDED_TITLES = new Set(['altay', 'alqasim ogullari']);

const TRAILER_MAP = {
  'the lord of the rings': {
    youtubeId: 'r5X-hFf6Bwo',
    sourceUrl: 'https://www.youtube.com/watch?v=r5X-hFf6Bwo',
    label: 'Official Trailer',
  },
  'the matrix': {
    youtubeId: 'vKQi3bBA1y8',
    sourceUrl: 'https://www.youtube.com/watch?v=vKQi3bBA1y8',
    label: 'Official Trailer',
  },
  inception: {
    youtubeId: 'YoHD9XEInc0',
    sourceUrl: 'https://www.youtube.com/watch?v=YoHD9XEInc0',
    label: 'Official Trailer',
  },
  'the shawshank redemption': {
    youtubeId: 'PLl99DlL6b4',
    sourceUrl: 'https://www.youtube.com/watch?v=PLl99DlL6b4',
    label: 'Official Trailer',
  },
  'the dark knight': {
    youtubeId: 'EXeTwQWrcwY',
    sourceUrl: 'https://www.youtube.com/watch?v=EXeTwQWrcwY',
    label: 'Official Trailer',
  },
  interstellar: {
    youtubeId: 'zSWdZVtXT7E',
    sourceUrl: 'https://www.youtube.com/watch?v=zSWdZVtXT7E',
    label: 'Official Trailer',
  },
  'pulp fiction': {
    youtubeId: 's7EdQ4FqbhY',
    sourceUrl: 'https://www.youtube.com/watch?v=s7EdQ4FqbhY',
    label: 'Official Trailer',
  },
  'fight club': {
    youtubeId: 'qtRKdVHc-cE',
    sourceUrl: 'https://www.youtube.com/watch?v=qtRKdVHc-cE',
    label: 'Trailer',
  },
  'the godfather': {
    youtubeId: 'UaVTIH8mujA',
    sourceUrl: 'https://www.youtube.com/watch?v=UaVTIH8mujA',
    label: '50th Anniversary Trailer',
  },
  'forrest gump': {
    youtubeId: 'bLvqoHBptjg',
    sourceUrl: 'https://www.youtube.com/watch?v=bLvqoHBptjg',
    label: 'Trailer',
  },
  'the avengers': {
    youtubeId: 'eOrNdBpGMv8',
    sourceUrl: 'https://www.youtube.com/watch?v=eOrNdBpGMv8',
    label: 'Official Trailer',
  },
};

function normalizeTitle(title = '') {
  return title.toLowerCase().trim().replace(/\s+/g, ' ');
}

export function getMovieTrailer(title) {
  const normalizedTitle = normalizeTitle(title);

  if (EXCLUDED_TITLES.has(normalizedTitle)) {
    return null;
  }

  return TRAILER_MAP[normalizedTitle] ?? null;
}
