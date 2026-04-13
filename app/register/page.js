'use client';
import { useState } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { apiFetch } from '../../lib/api';

export default function RegisterPage() {
  const router = useRouter();
  const [form, setForm] = useState({
    first_name: '',
    last_name: '',
    username: '',
    email: '',
    password: '',
    confirm_password: '',
  });
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');
  const [loading, setLoading] = useState(false);

  async function handleSubmit(e) {
    e.preventDefault();
    setError('');
    setSuccess('');
    setLoading(true);
    const res = await apiFetch('/api/auth/register/', {
      method: 'POST',
      body: JSON.stringify(form),
    });
    const data = await res.json();
    setLoading(false);
    if (res.ok) {
      setSuccess(data.detail || 'Qeydiyyat uğurlu! Email-inizi yoxlayın.');
    } else {
      const msg = typeof data === 'object' ? Object.values(data).flat().join(' ') : 'Xəta baş verdi.';
      setError(msg);
    }
  }

  function handleChange(e) {
    setForm({ ...form, [e.target.name]: e.target.value });
  }

  return (
    <div className="min-h-[80vh] flex items-center justify-center py-8">
      <div className="bg-zinc-900 border border-zinc-800 rounded-2xl p-8 w-full max-w-md shadow-2xl">
        <div className="text-center mb-8">
          <span className="text-5xl">🎬</span>
          <h1 className="text-2xl font-bold text-white mt-3">Hesab yarat</h1>
          <p className="text-zinc-400 text-sm mt-1">KinoApp-a qoşul</p>
        </div>

        <form onSubmit={handleSubmit} className="space-y-4">
          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className="text-zinc-400 text-xs mb-1 block">Ad</label>
              <input
                name="first_name"
                required
                value={form.first_name}
                onChange={handleChange}
                className="w-full bg-zinc-800 border border-zinc-700 rounded-lg px-3 py-3 text-white focus:outline-none focus:border-red-500 transition text-sm"
                placeholder="Adın"
              />
            </div>
            <div>
              <label className="text-zinc-400 text-xs mb-1 block">Soyad</label>
              <input
                name="last_name"
                required
                value={form.last_name}
                onChange={handleChange}
                className="w-full bg-zinc-800 border border-zinc-700 rounded-lg px-3 py-3 text-white focus:outline-none focus:border-red-500 transition text-sm"
                placeholder="Soyadın"
              />
            </div>
          </div>
          <div>
            <label className="text-zinc-400 text-xs mb-1 block">İstifadəçi adı</label>
            <input
              name="username"
              required
              value={form.username}
              onChange={handleChange}
              className="w-full bg-zinc-800 border border-zinc-700 rounded-lg px-4 py-3 text-white focus:outline-none focus:border-red-500 transition"
              placeholder="username"
            />
          </div>
          <div>
            <label className="text-zinc-400 text-xs mb-1 block">Email</label>
            <input
              name="email"
              type="email"
              required
              value={form.email}
              onChange={handleChange}
              className="w-full bg-zinc-800 border border-zinc-700 rounded-lg px-4 py-3 text-white focus:outline-none focus:border-red-500 transition"
              placeholder="email@..."
            />
          </div>
          <div>
            <label className="text-zinc-400 text-xs mb-1 block">Şifrə</label>
            <input
              name="password"
              type="password"
              required
              value={form.password}
              onChange={handleChange}
              className="w-full bg-zinc-800 border border-zinc-700 rounded-lg px-4 py-3 text-white focus:outline-none focus:border-red-500 transition"
              placeholder="••••••••"
            />
          </div>
          <div>
            <label className="text-zinc-400 text-xs mb-1 block">Şifrəni təsdiqlə</label>
            <input
              name="confirm_password"
              type="password"
              required
              value={form.confirm_password}
              onChange={handleChange}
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
              {success}
            </div>
          )}

          <button
            type="submit"
            disabled={loading}
            className="w-full bg-red-600 hover:bg-red-700 disabled:opacity-50 text-white font-semibold py-3 rounded-lg transition"
          >
            {loading ? 'Qeydiyyat edilir...' : 'Qeydiyyat'}
          </button>
        </form>

        <p className="text-center text-zinc-500 text-sm mt-6">
          Artıq hesabın var?{' '}
          <Link href="/login" className="text-red-400 hover:text-red-300 transition">
            Daxil ol
          </Link>
        </p>
      </div>
    </div>
  );
}
