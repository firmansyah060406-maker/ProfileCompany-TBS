import React, { useState } from 'react';
import { ADMIN_ACCOUNTS } from '../../config/authConfig';

export default function AdminLogin({ onLoginSuccess, onBackToPublic }) {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [errorMsg, setErrorMsg] = useState('');

  const handleSubmit = (e) => {
    e.preventDefault();
    setErrorMsg('');

    const trimmedEmail = email.trim().toLowerCase();

    if (!trimmedEmail || !password) {
      setErrorMsg('Email dan kata sandi wajib diisi.');
      return;
    }

    const foundUser = ADMIN_ACCOUNTS.find(
      (acc) => acc.email.toLowerCase() === trimmedEmail
    );

    if (!foundUser || foundUser.password !== password) {
      setErrorMsg('Email atau kata sandi tidak sesuai.');
      return;
    }

    onLoginSuccess({
      id: foundUser.id,
      name: foundUser.name,
      email: foundUser.email,
      role: foundUser.role,
      roleLabel: foundUser.roleLabel,
      allowedMenus: foundUser.allowedMenus,
    });
  };

  return (
    <div className="min-h-screen bg-slate-900 flex items-center justify-center px-4">
      <div className="max-w-md w-full bg-white rounded-2xl shadow-xl p-8">
        <div className="text-center mb-6">
          <img
            src="/images/logo-tbs.png"
            alt="Logo PT Tama Buana Service"
            className="h-14 w-auto mx-auto mb-3 object-contain"
          />
          <span className="inline-block px-3 py-1 text-xs font-semibold tracking-wider text-amber-700 bg-amber-100 rounded-full uppercase mb-2">
            CMS PT TBS
          </span>
          <h1 className="text-2xl font-bold text-slate-900">
            Login Admin Operasional
          </h1>
          <p className="text-sm text-slate-500 mt-1">
            PT Tama Buana Service
          </p>
        </div>

        {errorMsg && (
          <div
            role="alert"
            className="mb-5 p-3.5 rounded-lg bg-red-50 border border-red-300 text-red-700 text-sm font-medium flex items-center gap-2"
          >
            <span>⚠️</span>
            <span>{errorMsg}</span>
          </div>
        )}

        <form onSubmit={handleSubmit} className="space-y-4" noValidate>
          <div>
            <label
              htmlFor="admin-email"
              className="block text-sm font-medium text-slate-700 mb-1"
            >
              Email
            </label>
            <input
              id="admin-email"
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="admin@tamabuanaservice.co.id"
              className="w-full px-3.5 py-2.5 border border-slate-300 rounded-lg text-slate-900 focus:outline-none focus:ring-2 focus:ring-amber-500"
              autoComplete="username"
            />
          </div>

          <div>
            <label
              htmlFor="admin-password"
              className="block text-sm font-medium text-slate-700 mb-1"
            >
              Kata Sandi
            </label>
            <input
              id="admin-password"
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="Masukkan kata sandi"
              className="w-full px-3.5 py-2.5 border border-slate-300 rounded-lg text-slate-900 focus:outline-none focus:ring-2 focus:ring-amber-500"
              autoComplete="current-password"
            />
          </div>

          <button
            type="submit"
            className="w-full py-2.5 px-4 bg-amber-600 hover:bg-amber-700 text-white font-semibold rounded-lg transition cursor-pointer"
          >
            Masuk
          </button>
        </form>

        <div className="mt-6 pt-5 border-t border-slate-200">
          <p className="text-xs text-slate-400 text-center mb-2">
            Akun Pengujian UAT (Klik untuk isi otomatis):
          </p>
          <div className="grid grid-cols-2 gap-2 text-xs">
            <button
              type="button"
              onClick={() => {
                setEmail('admin@tamabuanaservice.co.id');
                setPassword('admin123');
                setErrorMsg('');
              }}
              className="p-2 border border-slate-200 rounded-lg hover:bg-slate-50 text-slate-700 font-medium cursor-pointer"
            >
              Admin Operasional
            </button>
            <button
              type="button"
              onClick={() => {
                setEmail('gudang@tamabuanaservice.co.id');
                setPassword('gudang123');
                setErrorMsg('');
              }}
              className="p-2 border border-slate-200 rounded-lg hover:bg-slate-50 text-slate-700 font-medium cursor-pointer"
            >
              Admin Gudang
            </button>
          </div>
        </div>

        {onBackToPublic && (
          <div className="mt-4 text-center">
            <button
              type="button"
              onClick={onBackToPublic}
              className="text-xs text-slate-500 hover:text-slate-800 underline cursor-pointer"
            >
              ← Kembali ke Website Utama
            </button>
          </div>
        )}
      </div>
    </div>
  );
}