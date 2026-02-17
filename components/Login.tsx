
import React, { useState } from 'react';
import { authService } from '../services/authService';

interface LoginProps {
  onAuthenticated: () => void;
  t: any;
}

const Login: React.FC<LoginProps> = ({ onAuthenticated, t }) => {
  const [mode, setMode] = useState<'login' | 'signup'>('login');
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!username.trim() || !password.trim()) return;

    setLoading(true);
    setError(null);

    // Artificial delay for better UX feel
    setTimeout(() => {
      let result;
      if (mode === 'signup') {
        result = authService.signup(username.trim(), password.trim());
      } else {
        result = authService.login(username.trim(), password.trim());
      }

      if (result.success) {
        onAuthenticated();
      } else {
        setError(t[result.error!] || result.error);
        setLoading(false);
      }
    }, 800);
  };

  return (
    <div className="flex-grow flex flex-col items-center justify-center px-8 py-12 text-center relative min-h-screen">
      <div className="absolute top-1/4 left-1/2 -translate-x-1/2 w-64 h-64 bg-primary/10 rounded-full blur-[80px]"></div>
      
      <div className="mb-8 relative z-10 animate-in fade-in slide-in-from-top duration-700">
        <div className="w-20 h-20 bg-background-dark border-2 border-primary rounded-[1.5rem] rotate-12 flex items-center justify-center mb-4 mx-auto glow-effect shadow-primary/20">
          <span className="material-icons text-4xl text-primary -rotate-12">auto_awesome</span>
        </div>
        <h1 className="text-2xl font-bold text-slate-100 mb-1">{t.title}</h1>
        <p className="text-primary text-xs font-bold tracking-widest uppercase">{mode === 'login' ? t.login : t.signup}</p>
      </div>

      <form 
        onSubmit={handleSubmit}
        className="w-full glass-card p-8 rounded-[2rem] space-y-5 relative z-10 max-w-sm overflow-hidden"
      >
        <div className="space-y-4">
          <div className="relative">
            <input 
              type="text"
              required
              value={username}
              onChange={(e) => setUsername(e.target.value)}
              placeholder={t.username}
              className={`w-full bg-background-dark/50 border border-primary/20 rounded-xl py-4 px-10 text-slate-100 focus:outline-none focus:border-primary transition-all text-sm font-medium ${t.dir === 'rtl' ? 'text-right' : 'text-left'}`}
            />
            <span className={`absolute top-1/2 -translate-y-1/2 text-primary/40 material-icons text-sm ${t.dir === 'rtl' ? 'right-4' : 'left-4'}`}>
              person
            </span>
          </div>

          <div className="relative">
            <input 
              type={showPassword ? "text" : "password"}
              required
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder={t.password}
              className={`w-full bg-background-dark/50 border border-primary/20 rounded-xl py-4 px-10 text-slate-100 focus:outline-none focus:border-primary transition-all text-sm font-medium ${t.dir === 'rtl' ? 'text-right' : 'text-left'}`}
            />
            <span className={`absolute top-1/2 -translate-y-1/2 text-primary/40 material-icons text-sm ${t.dir === 'rtl' ? 'right-4' : 'left-4'}`}>
              lock
            </span>
            <button
              type="button"
              onClick={() => setShowPassword(!showPassword)}
              className={`absolute top-1/2 -translate-y-1/2 text-slate-500 hover:text-primary transition-colors material-icons text-sm ${t.dir === 'rtl' ? 'left-4' : 'right-4'}`}
            >
              {showPassword ? 'visibility_off' : 'visibility'}
            </button>
          </div>
          
          {mode === 'signup' && (
            <p className="text-[10px] text-slate-500 font-bold uppercase tracking-wider text-right px-2 italic">
              * {t.passwordHint}
            </p>
          )}
        </div>

        {error && (
          <div className="p-3 bg-red-500/10 border border-red-500/20 text-red-500 rounded-xl text-center text-[10px] animate-shake font-bold">
            {error}
          </div>
        )}

        <button
          type="submit"
          disabled={loading}
          className="w-full bg-primary text-background-dark font-black py-4 rounded-xl transition-all active:scale-[0.97] disabled:opacity-50 flex items-center justify-center gap-2"
        >
          {loading ? (
            <div className="w-5 h-5 border-2 border-background-dark border-t-transparent rounded-full animate-spin"></div>
          ) : (
            mode === 'login' ? t.login : t.signup
          )}
        </button>

        <div className="pt-4 border-t border-white/5">
          <button
            type="button"
            onClick={() => { setMode(mode === 'login' ? 'signup' : 'login'); setError(null); setShowPassword(false); }}
            className="text-xs text-slate-400 hover:text-primary transition-colors"
          >
            {mode === 'login' ? t.noAccount : t.hasAccount} <span className="text-primary font-bold underline ml-1">{mode === 'login' ? t.signup : t.login}</span>
          </button>
        </div>
      </form>

      <p className="text-[10px] text-slate-600 leading-relaxed italic mt-8 max-w-[250px] z-10">
        {t.dir === 'rtl' 
          ? 'يتم حفظ تقدمك محلياً بشكل آمن. تأكد من استخدام كلمة مرور قوية لحماية حسابك.' 
          : 'Your progress is stored locally and securely. Ensure you use a strong password to protect your account.'}
      </p>
    </div>
  );
};

export default Login;
