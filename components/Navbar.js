'use client';
import Link from 'next/link';
import { useRouter, usePathname } from 'next/navigation';
import { useState, useEffect } from 'react';
import { getToken, removeToken } from '../lib/api';

const NAV_LINKS = [
  { href: '/movies', label: 'Filmlər' },
  { href: '/genres', label: 'Janrlar' },
  { href: '/studios', label: 'Studiyalar' },
];

export default function Navbar() {
  const router = useRouter();
  const pathname = usePathname();
  const [token, setToken] = useState(null);

  useEffect(() => {
    setToken(getToken());
  }, []);

  function handleLogout() {
    removeToken();
    router.push('/login');
  }

  return (
    <nav className="sticky top-0 z-50 bg-zinc-950/80 backdrop-blur-md border-b border-zinc-800/60">
      <div className="max-w-7xl mx-auto px-4 h-16 flex items-center justify-between gap-4">

        {/* Logo */}
        <Link href="/movies" className="flex items-center gap-2 flex-shrink-0">
          <span className="text-xl">🎬</span>
          <span className="text-white font-bold text-xl tracking-wide">
            Kino<span className="text-red-500">App</span>
          </span>
        </Link>

        {/* Nav links */}
        <div className="flex items-center gap-1">
          {NAV_LINKS.map(({ href, label }) => {
            const isActive = pathname === href || pathname.startsWith(href + '/');
            return (
              <Link
                key={href}
                href={href}
                className={`px-4 py-2 rounded-lg text-sm font-medium transition-colors duration-150 ${
                  isActive
                    ? 'bg-zinc-800 text-white'
                    : 'text-zinc-400 hover:text-white hover:bg-zinc-800/60'
                }`}
              >
                {label}
              </Link>
            );
          })}
        </div>

        {/* Auth button */}
        <div className="flex-shrink-0">
          {token ? (
            <button
              onClick={handleLogout}
              className="text-sm text-zinc-400 hover:text-white transition px-3 py-2 rounded-lg hover:bg-zinc-800"
            >
              Çıxış
            </button>
          ) : (
            <Link
              href="/login"
              className="bg-red-600 hover:bg-red-500 text-white px-4 py-2 rounded-lg text-sm font-medium transition-colors duration-150"
            >
              Giriş
            </Link>
          )}
        </div>

      </div>
    </nav>
  );
}
