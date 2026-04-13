'use client';
import { useState } from 'react';
import Link from 'next/link';
import { useParams } from 'next/navigation';
import { apiFetch } from '../../../../lib/api';

export default function ResetPasswordPage() {
  const { uid, token } = useParams();
  const [form, setForm] = useState({ new_password: '', confirm_password: '' });
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');
  const [loading, setLoading] = useState(false);

  async function handleSubmit(e) {
    e.preventDefault();
    setError('');
    setSuccess('');
    setLoading(true);
    const res = await apiFetch(`/api/auth/reset-password/${uid}/${token}/`, {
      method: 'POST',
      body: JSON.stringify(form),
    });
    const data = await res.json();
    setLoading(false);
    if (res.ok) {
      setSuccess(data.detail || 'Şifrəniz uğurla yeniləndi!');
    } else {
      const msg = typeof data === 'object' ? Object.values(data).flat().join(' ') : 'Xəta baş verdi.';
      setError(msg);
    }
  }

  return (
    <div className="min-h-[80vh] flex items-center justify-center">
      <div className="bg-zinc-900 border border-zinc-800 rounded-2xl p-8 w-full max-w-md shadow-2xl">
        <div className="text-center mb-8">
          <span className="text-5xl">🔑</span>
          <h1 className="text-2xl font-bold text-white mt-3">Yeni şifrə təyin et</h1>
          <p className="text-zinc-400 text-sm mt-1">Yeni şifrənizi daxil edin</p>
        </div>

        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label className="text-zinc-400 text-sm mb-1 block">Yeni şifrə</label>
            <input
              type="password"
              required
              value={form.new_password}
              onChange={(e) => setForm({ ...form, new_password: e.target.value })}
              className="w-full bg-zinc-800 border border-zinc-700 rounded-lg px-4 py-3 text-white focus:outline-none focus:border-red-500 transition"
              placeholder="••••••••"
            />
          </div>
          <div>
            <label className="text-zinc-400 text-sm mb-1 block">Şifrəni təsdiqlə</label>
            <input
              type="password"
              required
              value={form.confirm_password}
              onChange={(e) => setForm({ ...form, confirm_password: e.target.value })}
              className="w-full bg-zinc-800 border border-zinc-700 rounded-lg px-4 py-3 text-white focus:outline-none focus:border-red-500 transition"
              placeholder="••••••••"
            />
          </div>

          {error && (
            <div className="bg-red-900/30 border border-red-700 text-red-400 text-sm rounded-lg px-4 py-3">
              {error}
            </div>
          )}
          {success && (
            <div className="bg-emerald-900/30 border border-emerald-700 text-emerald-400 text-sm rounded-lg px-4 py-3">
              {success}{' '}
              <Link href="/login" className="underline font-semibold">
                Daxil ol
              </Link>
            </div>
          )}

          <button
            type="submit"
            disabled={loading || !!success}
            className="w-full bg-red-600 hover:bg-red-700 disabled:opacity-50 text-white font-semibold py-3 rounded-lg transition"
          >
            {loading ? 'Yenilənir...' : 'Şifrəni yenilə'}
          </button>
        </form>
      </div>
    </div>
  );
}
