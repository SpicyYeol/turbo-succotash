import React, { useState } from 'react';
import { Mail, Lock, ArrowRight, Sparkles, Check } from 'lucide-react';
import { motion } from 'motion/react';

interface LoginViewProps {
  onLogin: (email: string) => void;
}

export default function LoginView({ onLogin }: LoginViewProps) {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!email) {
      setError('Please enter your email address');
      return;
    }
    onLogin(email);
  };

  const handleQuickLogin = () => {
    onLogin('stitch@stunny.io');
  };

  return (
    <div className="relative min-h-[calc(100vh-4rem)] flex flex-col items-center justify-center px-4 py-8 overflow-hidden select-none">
      {/* Decorative Blur Spheres */}
      <div className="absolute top-[-10%] right-[-10%] w-[350px] h-[350px] bg-primary/10 rounded-full blur-3xl pointer-events-none"></div>
      <div className="absolute bottom-[-10%] left-[-10%] w-[350px] h-[350px] bg-secondary/10 rounded-full blur-3xl pointer-events-none"></div>

      <main className="w-full max-w-md flex flex-col items-center z-10 space-y-8">
        {/* Header / Logo */}
        <motion.header 
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="text-center"
        >
          <div className="inline-flex p-4 mb-4 rounded-2xl glass-card shadow-sm justify-center items-center relative">
            <div className="w-12 h-12 rounded-full border-2 border-primary flex items-center justify-center text-primary relative">
              <Check className="w-6 h-6 stroke-[3px]" />
              <motion.div 
                animate={{ rotate: 360 }}
                transition={{ repeat: Infinity, duration: 12, ease: "linear" }}
                className="absolute -inset-1 border border-dashed border-primary/35 rounded-full"
              />
            </div>
          </div>
          <h2 className="text-3xl font-bold tracking-tight text-primary font-sans">Stunny</h2>
          <p className="text-on-surface-variant font-body-sm text-sm mt-1 max-w-sm">
            Your high-end digital sanctuary.
          </p>
        </motion.header>

        {/* Login Box */}
        <motion.section 
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.5, delay: 0.1 }}
          className="w-full glass-card rounded-2xl shadow-xl p-8 md:p-10 space-y-8"
        >
          <form onSubmit={handleSubmit} className="space-y-6">
            {error && (
              <div className="p-3 text-xs bg-error/10 border border-error/20 text-error rounded-lg">
                {error}
              </div>
            )}

            {/* Email Field */}
            <div className="space-y-2">
              <label htmlFor="email" className="font-label-caps text-xs text-on-surface-variant block uppercase tracking-wider">
                Email Address
              </label>
              <div className="relative flex items-center border-b border-outline-variant focus-within:border-primary transition-colors">
                <Mail className="w-5 h-5 text-outline absolute left-0 bottom-2" />
                <input
                  id="email"
                  type="email"
                  value={email}
                  onChange={(e) => { setEmail(e.target.value); setError(''); }}
                  placeholder="name@example.com"
                  className="w-full pl-8 pb-2 pt-1 bg-transparent border-none focus:ring-0 font-body-lg text-on-surface placeholder:text-outline/40"
                  required
                />
              </div>
            </div>

            {/* Password Field */}
            <div className="space-y-2">
              <div className="flex justify-between items-center">
                <label htmlFor="password" className="font-label-caps text-xs text-on-surface-variant block uppercase tracking-wider">
                  Password
                </label>
                <button 
                  type="button" 
                  onClick={handleQuickLogin}
                  className="font-label-caps text-[10px] text-primary hover:text-primary-container transition-colors uppercase tracking-wider"
                >
                  Quick Guest Sign-In
                </button>
              </div>
              <div className="relative flex items-center border-b border-outline-variant focus-within:border-primary transition-colors">
                <Lock className="w-5 h-5 text-outline absolute left-0 bottom-2" />
                <input
                  id="password"
                  type="password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="••••••••"
                  className="w-full pl-8 pb-2 pt-1 bg-transparent border-none focus:ring-0 font-body-lg text-on-surface placeholder:text-outline/40"
                />
              </div>
            </div>

            {/* Submit Button */}
            <button
              id="login_btn"
              type="submit"
              className="w-full h-14 bg-primary text-on-primary hover:bg-primary-container active:scale-[0.98] font-semibold rounded-xl shadow-md transition-all flex items-center justify-center gap-2 cursor-pointer"
            >
              <span>Login</span>
              <ArrowRight className="w-5 h-5" />
            </button>
          </form>

          {/* Social Divider */}
          <div className="relative flex items-center py-2">
            <div className="flex-grow border-t border-outline-variant/50"></div>
            <span className="flex-shrink mx-4 font-label-caps text-[10px] text-outline uppercase tracking-wider">
              or continue with
            </span>
            <div className="flex-grow border-t border-outline-variant/50"></div>
          </div>

          {/* Social Logins */}
          <div className="grid grid-cols-3 gap-4">
            <button 
              onClick={handleQuickLogin}
              className="flex items-center justify-center h-12 rounded-xl bg-surface-container-low border border-outline-variant/30 hover:bg-surface-container-high transition-colors active:scale-95 cursor-pointer"
              title="Google Sign In"
            >
              <svg className="w-5 h-5" viewBox="0 0 24 24">
                <path d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z" fill="#4285F4"></path>
                <path d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z" fill="#34A853"></path>
                <path d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z" fill="#FBBC05"></path>
                <path d="M12 5.38c1.62 0 3.06.56 4.21 1.66l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z" fill="#EA4335"></path>
              </svg>
            </button>
            <button 
              onClick={handleQuickLogin}
              className="flex items-center justify-center h-12 rounded-xl bg-[#FEE500] hover:bg-[#FEE500]/90 transition-colors active:scale-95 cursor-pointer"
              title="Kakao Sign In"
            >
              <div className="w-5 h-5 rounded px-0.5 bg-[#3c2a23] text-[#FEE500] flex items-center justify-center font-bold text-[10px]">
                TALK
              </div>
            </button>
            <button 
              onClick={handleQuickLogin}
              className="flex items-center justify-center h-12 rounded-xl bg-black text-white hover:bg-black/90 transition-colors active:scale-95 cursor-pointer"
              title="Apple Sign In"
            >
              <Sparkles className="w-5 h-5 text-[#ffb2b7]" />
            </button>
          </div>
        </motion.section>

        {/* Footer Link */}
        <footer className="text-center">
          <p className="text-on-surface-variant font-body-sm text-sm">
            Don't have an account?{' '}
            <button 
              onClick={handleQuickLogin}
              className="text-primary font-bold ml-1 hover:underline cursor-pointer"
            >
              Sign Up
            </button>
          </p>
        </footer>
      </main>
    </div>
  );
}
