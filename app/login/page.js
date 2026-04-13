'use client';

import { useState } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { apiFetch, setToken } from '../../lib/api';

export default function LoginPage() {
  const router = useRouter();
  const [form, setForm] = useState({ username: '', password: '' });
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  async function handleSubmit(e) {
    e.preventDefault();
    setError('');
    setLoading(true);

    try {
      const res = await apiFetch('/api/auth/login/', {
        method: 'POST',
        body: JSON.stringify(form),
      });

      let data = null;
      try {
        data = await res.json();
      } catch {
        data = null;
      }

      if (res.ok && data?.token) {
        setToken(data.token);
        router.push('/movies');
        return;
      }

      setError(data?.detail || 'Giris zamani xeta bas verdi.');
    } catch {
      setError('Backend ile baglanti qurulmadi. Serveri yoxlayin.');
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="min-h-[80vh] flex items-center justify-center">
      <div className="bg-zinc-900 border border-zinc-800 rounded-2xl p-8 w-full max-w-md shadow-2xl">
        <div className="text-center mb-8">
          <span className="text-5xl">🎬</span>
          <h1 className="text-2xl font-bold text-white mt-3">KinoApp-a xos geldin</h1>
          <p className="text-zinc-400 text-sm mt-1">Hesabina daxil ol</p>
        </div>

        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label className="text-zinc-400 text-sm mb-1 block">Istifadeci adi ve ya Email</label>
            <input
              type="text"
              required
              value={form.username}
              onChange={(e) => setForm({ ...form, username: e.target.value })}
              className="w-full bg-zinc-800 border border-zinc-700 rounded-lg px-4 py-3 text-white focus:outline-none focus:border-red-500 transition"
              placeholder="username ve ya email@..."
            />
          </div>
          <div>
            <label className="text-zinc-400 text-sm mb-1 block">Sifre</label>
            <input
              type="password"
              required
              value={form.password}
              onChange={(e) => setForm({ ...form, password: e.target.value })}
              className="w-full bg-zinc-800 border border-zinc-700 rounded-lg px-4 py-3 text-white focus:outline-none focus:border-red-500 transition"
              placeholder="••••••••"
            />
          </div>

          {error && (
            <div className="bg-red-900/30 border border-red-700 text-red-400 text-sm rounded-lg px-4 py-3">
              {error}
            </div>
          )}

          <button
            type="submit"
            disabled={loading}
            className="w-full bg-red-600 hover:bg-red-700 disabled:opacity-50 text-white font-semibold py-3 rounded-lg transition"
          >
            {loading ? 'Giris edilir...' : 'Daxil ol'}
          </button>
        </form>

        <div className="mt-6 text-center space-y-2 text-sm">
          <Link href="/forgot-password" className="text-zinc-400 hover:text-red-400 transition block">
            Sifreni unutmusan?
          </Link>
          <p className="text-zinc-500">
            Hesabin yoxdur?{' '}
            <Link href="/register" className="text-red-400 hover:text-red-300 transition">
              Qeydiyyat
            </Link>
          </p>
        </div>
      </div>
    </div>
  );
}
