'use client';

import { useState } from 'react';
import Link from 'next/link';
import { apiFetch } from '../../lib/api';

export default function ForgotPasswordPage() {
  const [email, setEmail] = useState('');
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');
  const [loading, setLoading] = useState(false);

  async function handleSubmit(e) {
    e.preventDefault();
    setError('');
    setSuccess('');
    setLoading(true);

    try {
      const res = await apiFetch('/api/auth/forgot-password/', {
        method: 'POST',
        body: JSON.stringify({ email }),
      });

      let data = null;
      try {
        data = await res.json();
      } catch {
        data = null;
      }

      if (res.ok) {
        setSuccess(data?.detail || 'Reset linki emailinize gonderildi.');
        return;
      }

      const message =
        typeof data === 'object' && data
          ? Object.values(data).flat().join(' ')
          : 'Xeta bas verdi.';
      setError(message);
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
          <span className="text-5xl">🔐</span>
          <h1 className="text-2xl font-bold text-white mt-3">Sifreni unutmusan?</h1>
          <p className="text-zinc-400 text-sm mt-1">Emailini daxil et, reset linki gondereceyik</p>
        </div>

        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label className="text-zinc-400 text-sm mb-1 block">Email unvani</label>
            <input
              type="email"
              required
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="w-full bg-zinc-800 border border-zinc-700 rounded-lg px-4 py-3 text-white focus:outline-none focus:border-red-500 transition"
              placeholder="email@..."
            />
          </div>

          {error && (
            <div className="bg-red-900/30 border border-red-700 text-red-400 text-sm rounded-lg px-4 py-3">
              {error}
            </div>
          )}
          {success && (
            <div className="bg-emerald-900/30 border border-emerald-700 text-emerald-400 text-sm rounded-lg px-4 py-3">
              {success}
            </div>
          )}

          <button
            type="submit"
            disabled={loading}
            className="w-full bg-red-600 hover:bg-red-700 disabled:opacity-50 text-white font-semibold py-3 rounded-lg transition"
          >
            {loading ? 'Gonderilir...' : 'Reset linki gonder'}
          </button>
        </form>

        <p className="text-center text-zinc-500 text-sm mt-6">
          <Link href="/login" className="text-red-400 hover:text-red-300 transition">
            ← Girise qayit
          </Link>
        </p>
      </div>
    </div>
  );
}
