import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Eye, EyeOff, ArrowRight, AlertCircle } from 'lucide-react';
import { BuyerType } from '../types';

interface LoginProps {
  onLogin: (role: BuyerType, dbRole: string) => void;
  onNavigateToRegister: () => void;
}

const GoogleIcon = () => (
  <svg width="20" height="20" viewBox="0 0 24 24">
    <path d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z" fill="#4285F4" />
    <path d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z" fill="#34A853" />
    <path d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l3.66-2.84z" fill="#FBBC05" />
    <path d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z" fill="#EA4335" />
  </svg>
);

export const Login: React.FC<LoginProps> = ({ onLogin, onNavigateToRegister }) => {
  const [showPassword, setShowPassword] = useState(false);
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [errorMessage, setErrorMessage] = useState('');

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMessage('');
    setIsLoading(true);

    try {
      const response = await fetch('/api/auth/login', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email, password })
      });

      const data = await response.json();

      if (response.ok && data.token) {
        localStorage.setItem('token', data.token);
        const dbRole: string = data.user.role; // RETAIL | WHOLESALE | ADMIN
        const buyerRole: BuyerType = dbRole === 'WHOLESALE' ? 'international' : 'retail';
        onLogin(buyerRole, dbRole);
      } else {
        setErrorMessage('Email or Password is incorrect. Please check and try again.');
      }
    } catch (err) {
      console.error('Login error:', err);
      setErrorMessage('Unable to connect to the server. Please try again shortly.');
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="min-h-screen bg-brand-bg flex items-center justify-center py-20 px-4"
    >
      <div className="max-w-[480px] w-full bg-white p-12 shadow-[0_20px_50px_rgba(0,0,0,0.08)] rounded-[32px] border border-gray-100">
        <div className="text-center mb-10">
          <div className="mb-6">
            <h1 className="text-3xl font-serif font-black tracking-tight text-brand-navy leading-none">ZAYNO</h1>
            <p className="text-brand-gold text-[10px] tracking-[0.4em] font-bold mt-1 uppercase">Global Export</p>
          </div>
          <h2 className="text-2xl font-serif font-bold text-brand-charcoal">Welcome Back</h2>
        </div>

        <button className="w-full flex items-center justify-center gap-4 py-4 border border-gray-200 rounded-xl hover:bg-gray-50 transition-all mb-8">
          <GoogleIcon />
          <span className="text-sm font-semibold text-[#1A1A1A]">Continue with Google</span>
        </button>

        <div className="flex items-center gap-4 mb-8">
          <div className="h-[1px] flex-1 bg-gray-100"></div>
          <span className="text-[10px] font-bold text-brand-gold uppercase tracking-widest">OR</span>
          <div className="h-[1px] flex-1 bg-gray-100"></div>
        </div>

        {/* Inline Error Banner */}
        <AnimatePresence>
          {errorMessage && (
            <motion.div
              initial={{ opacity: 0, y: -8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
              transition={{ duration: 0.2 }}
              className="flex items-start gap-3 bg-red-50 border border-red-200 rounded-xl px-4 py-3 mb-6"
            >
              <AlertCircle size={16} className="text-red-500 shrink-0 mt-0.5" />
              <p className="text-[11px] font-semibold text-red-700 leading-relaxed">{errorMessage}</p>
            </motion.div>
          )}
        </AnimatePresence>

        <form onSubmit={handleSubmit} className="space-y-6">
          <div className="space-y-2">
            <label className="text-[10px] font-black uppercase tracking-widest text-[#1A1A1A] block">
              Email Address
            </label>
            <input
              type="email"
              value={email}
              onChange={(e) => { setEmail(e.target.value); setErrorMessage(''); }}
              placeholder="you@example.com"
              className={`w-full bg-[#F8F8F8] border rounded-xl p-4 text-sm focus:ring-1 focus:ring-brand-gold transition-all outline-none text-[#1A1A1A] ${errorMessage ? 'border-red-300' : 'border-transparent'}`}
            />
          </div>

          <div className="space-y-2">
            <label className="text-[10px] font-black uppercase tracking-widest text-[#1A1A1A] block">
              Password
            </label>
            <div className="relative">
              <input
                type={showPassword ? "text" : "password"}
                value={password}
                onChange={(e) => { setPassword(e.target.value); setErrorMessage(''); }}
                placeholder="••••••••"
                className={`w-full bg-[#F8F8F8] border rounded-xl p-4 text-sm focus:ring-1 focus:ring-brand-gold transition-all outline-none text-[#1A1A1A] ${errorMessage ? 'border-red-300' : 'border-transparent'}`}
              />
              <button
                type="button"
                onClick={() => setShowPassword(!showPassword)}
                className="absolute right-4 top-1/2 -translate-y-1/2 text-gray-400 hover:text-gray-600"
              >
                {showPassword ? <EyeOff size={18} /> : <Eye size={18} />}
              </button>
            </div>
          </div>

          <div className="text-right">
            <button type="button" className="text-[10px] font-bold text-brand-gold uppercase tracking-widest hover:underline">
              Forgot Password?
            </button>
          </div>

          <button
            type="submit"
            disabled={isLoading || !email || !password}
            className="w-full py-5 bg-brand-navy text-white text-xs font-bold uppercase tracking-[0.2em] transition-all shadow-xl rounded-2xl hover:bg-brand-navy/90 flex items-center justify-center gap-2 disabled:opacity-60 disabled:cursor-not-allowed"
          >
            {isLoading ? (
              <span className="flex items-center gap-2">
                <svg className="animate-spin h-4 w-4" viewBox="0 0 24 24" fill="none">
                  <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
                  <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8v8H4z" />
                </svg>
                Signing In...
              </span>
            ) : (
              <>Sign In <ArrowRight size={16} /></>
            )}
          </button>
        </form>

        <div className="mt-12 pt-8 border-t border-gray-50 text-center">
          <p className="text-[10px] font-bold uppercase tracking-widest text-gray-400">
            Don't have an account?{' '}
            <span onClick={onNavigateToRegister} className="text-brand-gold cursor-pointer hover:underline">
              Register Now
            </span>
          </p>
        </div>
      </div>
    </motion.div>
  );
};
