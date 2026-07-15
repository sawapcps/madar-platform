import { useState } from 'react';
import { Orbit, Lock, Mail, ArrowRight, ShieldCheck, AlertCircle } from 'lucide-react';
import { supabase } from '../lib/supabase';

export default function AdminLogin() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError('');

    const { error: signInError } = await supabase.auth.signInWithPassword({
      email,
      password,
    });

    if (signInError) {
      setError('بيانات الدخول غير صحيحة. يرجى المحاولة مرة أخرى.');
      setLoading(false);
    }
    // onAuthStateChange in useAuth will update the session and route will switch
  };

  return (
    <div className="min-h-screen flex items-center justify-center px-5 py-12 bg-slate-50 relative overflow-hidden">
      <div className="absolute inset-0 grid-pattern opacity-50" />
      <div className="absolute top-10 right-10 w-72 h-72 bg-teal-200/30 rounded-full blur-3xl" />
      <div className="absolute bottom-10 left-10 w-72 h-72 bg-amber-200/20 rounded-full blur-3xl" />

      <div className="relative w-full max-w-md animate-scale-in">
        <div className="flex items-center justify-center gap-2.5 mb-8">
          <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-teal-500 to-teal-700 flex items-center justify-center shadow-lg shadow-teal-500/30">
            <Orbit className="w-7 h-7 text-white" strokeWidth={2.5} />
          </div>
          <div className="flex flex-col leading-tight">
            <span className="text-xl font-extrabold text-slate-900" style={{ fontFamily: 'Cairo, sans-serif' }}>
              مدار تيك
            </span>
            <span className="text-[10px] font-bold text-teal-600 tracking-wider">MADAR TECH</span>
          </div>
        </div>

        <div className="bg-white/80 backdrop-blur-xl rounded-2xl border border-white/60 shadow-xl shadow-slate-200/50 p-8">
          <div className="text-center mb-7">
            <div className="inline-flex w-14 h-14 rounded-xl bg-teal-50 items-center justify-center mb-4 border border-teal-100">
              <ShieldCheck className="w-7 h-7 text-teal-600" />
            </div>
            <h1 className="text-2xl font-black text-slate-900 mb-1" style={{ fontFamily: 'Cairo, sans-serif' }}>
              لوحة الإدارة
            </h1>
            <p className="text-sm text-slate-500 font-bold">تسجيل دخول المسؤول</p>
          </div>

          <form onSubmit={handleSubmit} className="flex flex-col gap-5">
            <div>
              <label className="block text-sm font-bold text-slate-700 mb-2">البريد الإلكتروني</label>
              <div className="relative">
                <Mail className="absolute right-4 top-1/2 -translate-y-1/2 w-5 h-5 text-slate-400" />
                <input
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="admin@madartech.uk"
                  required
                  dir="ltr"
                  className="w-full pr-12 pl-4 py-3.5 rounded-xl bg-slate-50 border border-slate-200 text-slate-900 text-right placeholder:text-slate-400 focus:outline-none focus:border-teal-400 focus:bg-white focus:ring-4 focus:ring-teal-100 transition-all"
                />
              </div>
            </div>

            <div>
              <label className="block text-sm font-bold text-slate-700 mb-2">كلمة المرور</label>
              <div className="relative">
                <Lock className="absolute right-4 top-1/2 -translate-y-1/2 w-5 h-5 text-slate-400" />
                <input
                  type="password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="••••••••"
                  required
                  className="w-full pr-12 pl-4 py-3.5 rounded-xl bg-slate-50 border border-slate-200 text-slate-900 placeholder:text-slate-400 focus:outline-none focus:border-teal-400 focus:bg-white focus:ring-4 focus:ring-teal-100 transition-all"
                />
              </div>
            </div>

            {error && (
              <div className="flex items-center gap-2 px-4 py-3 rounded-xl bg-red-50 border border-red-100 text-sm text-red-600 font-bold">
                <AlertCircle className="w-4 h-4 flex-shrink-0" />
                {error}
              </div>
            )}

            <button
              type="submit"
              disabled={loading}
              className="btn-primary w-full disabled:opacity-60 disabled:cursor-not-allowed"
            >
              {loading ? (
                <span className="flex items-center gap-2">
                  <span className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                  جاري التحقق...
                </span>
              ) : (
                <span className="flex items-center gap-2">
                  تسجيل الدخول
                  <ArrowRight className="w-5 h-5" />
                </span>
              )}
            </button>
          </form>
        </div>

        <div className="text-center mt-6">
          <a href="/" className="text-sm text-slate-500 font-bold hover:text-teal-600 transition-colors">
            ← العودة للصفحة الرئيسية
          </a>
        </div>
      </div>
    </div>
  );
}
