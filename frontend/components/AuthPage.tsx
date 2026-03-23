import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ArrowLeft, Mail, Lock, User, Chrome } from 'lucide-react';
import { COLORS } from '../constants';

import { auth, googleProvider, signInWithPopup } from '../firebase';
import toast, { Toaster } from 'react-hot-toast';

interface AuthPageProps {
  onNavigateHome: () => void;
  onNavigateAdmin: () => void;
}

const AuthPage: React.FC<AuthPageProps> = ({ onNavigateHome, onNavigateAdmin }) => {
  const [mode, setMode] = useState<'login' | 'signup'>('login');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [name, setName] = useState('');
  const [loading, setLoading] = useState(false);

  // ── Email/Password: goes directly to MongoDB backend (NO Firebase) ──
  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);

    try {
      const endpoint = mode === 'signup' ? '/api/auth/register' : '/api/auth/login';

      const body: any = { email, password };
      if (mode === 'signup') {
        const parts = name.split(' ');
        body.firstName = parts[0] || '';
        body.lastName = parts.slice(1).join(' ') || '';
      }

      const res = await fetch(`http://localhost:5000${endpoint}`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(body),
      });

      const data = await res.json();
      if (!res.ok) throw new Error(data.message || 'Authentication failed');

      // Store the JWT token for future authenticated requests
      localStorage.setItem('token', data.token);
      localStorage.setItem('user', JSON.stringify(data));

      toast.success(mode === 'signup' ? 'Account created successfully!' : 'Signed in successfully!');
      console.log('Auth success:', data);
      setTimeout(() => onNavigateHome(), 1000);
    } catch (error: any) {
      console.error('Auth error:', error);
      toast.error(error.message || 'Authentication failed');
    } finally {
      setLoading(false);
    }
  };

  // ── Google Sign-in: goes through Firebase, then syncs firebaseUid to MongoDB ──
  const handleGoogleAuth = async () => {
    try {
      const result = await signInWithPopup(auth, googleProvider);
      const firebaseUser = result.user;

      // Get Firebase ID token for server-side verification
      const idToken = await firebaseUser.getIdToken();

      const displayName = firebaseUser.displayName || '';
      const parts = displayName.split(' ');
      const firstName = parts[0] || '';
      const lastName = parts.slice(1).join(' ') || '';

      const res = await fetch('http://localhost:5000/api/auth/sync', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${idToken}`,
        },
        body: JSON.stringify({ firstName, lastName }),
      });

      const data = await res.json();
      if (!res.ok) throw new Error(data.message || 'Failed to sync with backend');

      localStorage.setItem('user', JSON.stringify(data));
      console.log('Google auth synced:', data);

      toast.success('Signed in with Google!');
      setTimeout(() => onNavigateHome(), 1000);
    } catch (error: any) {
      console.error('Google Auth error:', error);
      toast.error(error.message || 'Google Authentication failed');
    }
  };

  return (
    <>
      <Toaster position="top-right" toastOptions={{ 
        style: {
          background: '#10002b',
          color: '#fff',
          border: '1px solid rgba(255,255,255,0.1)'
        } 
      }} />
      <motion.div 
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        className="min-h-screen bg-[#10002b] relative flex items-center justify-center p-6"
      >
      {/* Background aesthetic touches */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-1/4 -left-64 w-96 h-96 bg-[#e0aaff]/10 blur-[120px] rounded-full" />
        <div className="absolute bottom-1/4 -right-64 w-96 h-96 bg-[#7b2cbf]/10 blur-[120px] rounded-full" />
      </div>

      {/* Back to Home Button */}
      <button
        onClick={onNavigateHome}
        className="absolute top-8 left-8 text-white/50 hover:text-white flex items-center space-x-2 transition-colors z-10 group"
      >
        <ArrowLeft size={20} className="group-hover:-translate-x-1 transition-transform" />
        <span className="text-xs font-black tracking-widest uppercase">Back to Showroom</span>
      </button>

      {/* Auth Container */}
      <div className="w-full max-w-md bg-[#10002b] border border-white/10 shadow-[0_0_50px_rgba(0,0,0,0.5)] z-10 overflow-hidden">
        
        {/* Header / Brand */}
        <div className="p-8 pb-0 text-center relative">
            <motion.div 
              className="flex items-center justify-center space-x-3 mb-6"
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: 0.1 }}
            >
              <div className="w-10 h-10 bg-[#e0aaff] rounded-none transform rotate-45 flex items-center justify-center shadow-[0_0_20px_rgba(224, 170, 255,0.3)]">
                <div className="w-5 h-5 bg-[#10002b] transform -rotate-45" />
              </div>
            </motion.div>
          <h2 className="text-3xl font-black serif text-white mb-3">
            {mode === 'login' ? 'Welcome Back' : 'Join J S TEXTILES'}
          </h2>
          <p className="text-[#94A3B8] text-sm font-light">
            {mode === 'login'
              ? 'Enter your credentials to access your account.'
              : 'Create an account to explore premium textiles.'}
          </p>
        </div>

        {/* Top Bar Toggle */}
        <div className="flex border-b border-white/10 mt-10">
          <button
            onClick={() => setMode('login')}
            className={`flex-1 py-4 text-sm font-black tracking-[0.2em] uppercase transition-colors relative ${
              mode === 'login' ? 'text-white' : 'text-white/40 hover:text-white/70'
            }`}
          >
            Log In
            {mode === 'login' && (
              <motion.div
                layoutId="activeTabPage"
                className="absolute bottom-0 left-0 right-0 h-[2px] bg-[#e0aaff]"
              />
            )}
          </button>
          <button
            onClick={() => setMode('signup')}
            className={`flex-1 py-4 text-sm font-black tracking-[0.2em] uppercase transition-colors relative ${
              mode === 'signup' ? 'text-white' : 'text-white/40 hover:text-white/70'
            }`}
          >
            Sign Up
            {mode === 'signup' && (
              <motion.div
                layoutId="activeTabPage"
                className="absolute bottom-0 left-0 right-0 h-[2px] bg-[#e0aaff]"
              />
            )}
          </button>
        </div>

        <div className="p-8">
          {/* Form */}
          <form onSubmit={handleSubmit} className="space-y-5">
            <AnimatePresence mode="wait">
              {mode === 'signup' && (
                <motion.div
                  initial={{ opacity: 0, height: 0 }}
                  animate={{ opacity: 1, height: 'auto' }}
                  exit={{ opacity: 0, height: 0 }}
                  className="relative overflow-hidden"
                >
                  <User size={18} className="absolute left-4 top-1/2 -translate-y-1/2 text-white/40" />
                  <input
                    type="text"
                    placeholder="Full Name"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    required={mode === 'signup'}
                    className="w-full bg-white/5 border border-white/10 pl-12 pr-4 py-4 text-sm text-white placeholder-white/40 outline-none focus:border-[#e0aaff] transition-colors"
                  />
                </motion.div>
              )}
            </AnimatePresence>

            <div className="relative">
              <Mail size={18} className="absolute left-4 top-1/2 -translate-y-1/2 text-white/40" />
              <input
                type="email"
                placeholder="Email Address"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
                className="w-full bg-white/5 border border-white/10 pl-12 pr-4 py-4 text-sm text-white placeholder-white/40 outline-none focus:border-[#e0aaff] transition-colors"
              />
            </div>

            <div className="relative">
              <Lock size={18} className="absolute left-4 top-1/2 -translate-y-1/2 text-white/40" />
              <input
                type="password"
                placeholder="Password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                required
                className="w-full bg-white/5 border border-white/10 pl-12 pr-4 py-4 text-sm text-white placeholder-white/40 outline-none focus:border-[#e0aaff] transition-colors"
              />
            </div>

            {mode === 'login' && (
              <div className="flex justify-end pt-1">
                <a href="#" className="text-xs text-[#94A3B8] hover:text-[#e0aaff] transition-colors">
                  Forgot Password?
                </a>
              </div>
            )}

            <button
              type="submit"
              disabled={loading}
              className="w-full bg-[#e0aaff] text-[#10002b] font-black tracking-widest uppercase text-sm py-4 hover:bg-white transition-colors mt-4 disabled:opacity-50"
            >
              {loading ? 'Processing...' : mode === 'login' ? 'Sign In' : 'Create Account'}
            </button>
          </form>

          <div className="relative my-8">
            <div className="absolute inset-0 flex items-center">
              <div className="w-full border-t border-white/10"></div>
            </div>
            <div className="relative flex justify-center text-xs">
              <span className="bg-[#10002b] px-4 text-white/40 uppercase tracking-widest font-black">Or</span>
            </div>
          </div>

          {/* Google Auth Button */}
          <button
            onClick={handleGoogleAuth}
            type="button"
            className="w-full bg-white/5 border border-white/10 text-white font-bold text-sm py-4 flex items-center justify-center space-x-3 hover:bg-white/10 transition-colors group"
          >
            <Chrome size={20} className="text-white/70 group-hover:text-white transition-colors" />
            <span>Continue with Google</span>
          </button>

          {/* Admin Navigation */}
          <div className="mt-8 text-center pt-2">
            <button
              onClick={onNavigateAdmin}
              className="text-[10px] text-white/30 hover:text-white/60 uppercase tracking-widest font-bold transition-colors"
            >
              Admin Portal
            </button>
          </div>
        </div>
      </div>
    </motion.div>
    </>
  );
};

export default AuthPage;
