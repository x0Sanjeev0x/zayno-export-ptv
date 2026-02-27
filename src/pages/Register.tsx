import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Globe, Users, Eye, EyeOff, ArrowRight, AlertCircle, CheckCircle2 } from 'lucide-react';
import { BuyerType } from '../types';

interface RegisterProps {
  onRegister: (role: BuyerType, dbRole: string) => void;
  onNavigateToLogin: () => void;
}

const GoogleIcon = () => (
  <svg width="20" height="20" viewBox="0 0 24 24">
    <path d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z" fill="#4285F4" />
    <path d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z" fill="#34A853" />
    <path d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l3.66-2.84z" fill="#FBBC05" />
    <path d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z" fill="#EA4335" />
  </svg>
);

export const Register: React.FC<RegisterProps> = ({ onRegister, onNavigateToLogin }) => {
  const [selectedRole, setSelectedRole] = useState<BuyerType | null>(null);
  const [showPassword, setShowPassword] = useState(false);
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [errorMessage, setErrorMessage] = useState('');
  const [successMessage, setSuccessMessage] = useState('');

  const isFormValid = !!(selectedRole && name && email && password && password === confirmPassword);

  const handleRegister = async () => {
    if (!selectedRole || !isFormValid) return;

    setErrorMessage('');
    setSuccessMessage('');
    setIsLoading(true);

    try {
      const response = await fetch('/api/auth/register', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          name,
          email,
          password,
          role: selectedRole === 'international' ? 'WHOLESALE' : 'RETAIL'
        })
      });

      const data = await response.json();

      if (response.ok && data.token) {
        localStorage.setItem('token', data.token);
        setSuccessMessage('Your account has been successfully registered! Logging you in...');
        const dbRole: string = data.user.role;
        setTimeout(() => {
          onRegister(selectedRole, dbRole);
        }, 1500);
      } else {
        setErrorMessage(data.error || 'Registration failed. Please check your details and try again.');
      }
    } catch (err) {
      console.error('Registration error:', err);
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
      <div className="max-w-[720px] w-full bg-white p-12 shadow-[0_20px_50px_rgba(0,0,0,0.08)] rounded-[32px] border border-gray-100">
        <div className="text-center mb-10">
          <div className="mb-6">
            <h1 className="text-3xl font-serif font-black tracking-tight text-brand-navy leading-none">ZAYNO</h1>
            <p className="text-brand-gold text-[10px] tracking-[0.4em] font-bold mt-1 uppercase">Global Export</p>
          </div>
          <h2 className="text-2xl font-serif font-bold text-brand-charcoal">Create Your Account</h2>
        </div>

        {/* Account Type Selection */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-8">
          <button
            onClick={() => setSelectedRole('international')}
            className={`p-6 border transition-all rounded-2xl flex items-center gap-4 text-left ${selectedRole === 'international'
              ? 'border-brand-gold bg-brand-gold/5'
              : 'border-gray-100 bg-[#F8F8F8] hover:border-gray-200'
              }`}
          >
            <div className={`w-12 h-12 rounded-2xl flex items-center justify-center ${selectedRole === 'international' ? 'bg-brand-gold text-white' : 'bg-gray-200 text-gray-400'}`}>
              <Globe size={24} />
            </div>
            <div>
              <p className="text-[10px] font-black uppercase tracking-widest text-[#1A1A1A]">International</p>
              <p className="text-[10px] text-gray-400 uppercase tracking-widest mt-1">Wholesale Buyer</p>
            </div>
          </button>

          <button
            onClick={() => setSelectedRole('retail')}
            className={`p-6 border transition-all rounded-2xl flex items-center gap-4 text-left ${selectedRole === 'retail'
              ? 'border-brand-gold bg-brand-gold/5'
              : 'border-gray-100 bg-[#F8F8F8] hover:border-gray-200'
              }`}
          >
            <div className={`w-12 h-12 rounded-2xl flex items-center justify-center ${selectedRole === 'retail' ? 'bg-brand-gold text-white' : 'bg-gray-200 text-gray-400'}`}>
              <Users size={24} />
            </div>
            <div>
              <p className="text-[10px] font-black uppercase tracking-widest text-[#1A1A1A]">Retail</p>
              <p className="text-[10px] text-gray-400 uppercase tracking-widest mt-1">Personal Shopping</p>
            </div>
          </button>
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

        {/* Inline Status Messages */}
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
          {successMessage && (
            <motion.div
              initial={{ opacity: 0, y: -8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
              transition={{ duration: 0.2 }}
              className="flex items-start gap-3 bg-emerald-50 border border-emerald-200 rounded-xl px-4 py-3 mb-6"
            >
              <CheckCircle2 size={16} className="text-emerald-600 shrink-0 mt-0.5" />
              <p className="text-[11px] font-semibold text-emerald-700 leading-relaxed">{successMessage}</p>
            </motion.div>
          )}
        </AnimatePresence>

        <div className="space-y-6">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="space-y-2">
              <label className="text-[10px] font-black uppercase tracking-widest text-[#1A1A1A] block">
                Full Name
              </label>
              <input
                type="text"
                value={name}
                onChange={(e) => { setName(e.target.value); setErrorMessage(''); }}
                placeholder="John Doe"
                className="w-full bg-[#F8F8F8] border-none rounded-xl p-4 text-sm focus:ring-1 focus:ring-brand-gold transition-all outline-none text-[#1A1A1A]"
              />
            </div>
            <div className="space-y-2">
              <label className="text-[10px] font-black uppercase tracking-widests text-[#1A1A1A] block">
                Email Address
              </label>
              <input
                type="email"
                value={email}
                onChange={(e) => { setEmail(e.target.value); setErrorMessage(''); }}
                placeholder="john@example.com"
                className="w-full bg-[#F8F8F8] border-none rounded-xl p-4 text-sm focus:ring-1 focus:ring-brand-gold transition-all outline-none text-[#1A1A1A]"
              />
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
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
                  className="w-full bg-[#F8F8F8] border-none rounded-xl p-4 text-sm focus:ring-1 focus:ring-brand-gold transition-all outline-none text-[#1A1A1A]"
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
            <div className="space-y-2">
              <label className="text-[10px] font-black uppercase tracking-widest text-[#1A1A1A] block">
                Confirm Password
              </label>
              <input
                type="password"
                value={confirmPassword}
                onChange={(e) => { setConfirmPassword(e.target.value); setErrorMessage(''); }}
                placeholder="••••••••"
                className={`w-full bg-[#F8F8F8] border rounded-xl p-4 text-sm focus:ring-1 focus:ring-brand-gold transition-all outline-none text-[#1A1A1A] ${confirmPassword && password !== confirmPassword ? 'border-red-300' : 'border-transparent'}`}
              />
              {confirmPassword && password !== confirmPassword && (
                <p className="text-[10px] text-red-500 font-semibold mt-1">Passwords do not match.</p>
              )}
            </div>
          </div>

          <button
            type="button"
            disabled={!isFormValid || isLoading}
            onClick={handleRegister}
            className={`w-full py-5 text-white text-xs font-bold uppercase tracking-[0.2em] transition-all shadow-xl rounded-2xl flex items-center justify-center gap-2 mt-4 ${isFormValid && !isLoading ? 'bg-brand-navy hover:bg-brand-navy/90' : 'bg-gray-200 cursor-not-allowed'
              }`}
          >
            {isLoading ? (
              <span className="flex items-center gap-2">
                <svg className="animate-spin h-4 w-4" viewBox="0 0 24 24" fill="none">
                  <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
                  <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8v8H4z" />
                </svg>
                Creating Account...
              </span>
            ) : (
              <>Create Account <ArrowRight size={16} /></>
            )}
          </button>
        </div>

        <div className="mt-12 pt-8 border-t border-gray-50 text-center">
          <p className="text-[10px] font-bold uppercase tracking-widest text-gray-400">
            Already have an account?{' '}
            <span onClick={onNavigateToLogin} className="text-brand-gold cursor-pointer hover:underline">
              Sign In
            </span>
          </p>
        </div>
      </div>
    </motion.div>
  );
};
