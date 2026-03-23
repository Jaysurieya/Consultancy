import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { ArrowLeft, Mail, Lock, ShieldCheck } from 'lucide-react';


import toast from 'react-hot-toast';

interface AdminLoginPageProps {
  onNavigateUserAuth: () => void;
  onNavigateHome: () => void;
}

const AdminLoginPage: React.FC<AdminLoginPageProps> = ({ onNavigateUserAuth, onNavigateHome }) => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (email === 'jaysurieyayuvaraja@gmail.com' && password === '1409JAY@') {
      toast.success('Admin Authenticated');
      localStorage.setItem('user', JSON.stringify({ email: 'jaysurieyayuvaraja@gmail.com', role: 'admin' }));
      window.location.href = '/admin-dashboard';
    } else {
      toast.error('Invalid admin credentials. Access denied.');
    }
  };

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="min-h-screen bg-[#10002b] relative flex items-center justify-center p-6"
    >
      {/* Background aesthetic touches (Admin specific color palette - Ruby/Red hints) */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-1/4 -left-64 w-96 h-96 bg-[#ff3f6c]/10 blur-[120px] rounded-full" />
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
      <div className="w-full max-w-md bg-[#10002b] border border-[#ff3f6c]/20 shadow-[0_0_50px_rgba(255,63,108,0.15)] z-10 overflow-hidden relative">

        {/* Top Accent Line */}
        <div className="absolute top-0 left-0 w-full h-[2px] bg-gradient-to-r from-transparent via-[#ff3f6c] to-transparent" />

        {/* Header / Brand */}
        <div className="p-8 pb-0 text-center relative mt-4">
          <motion.div
            className="flex items-center justify-center space-x-3 mb-6"
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.1 }}
          >
            <div className="w-12 h-12 bg-[#ff3f6c]/20 rounded-full flex items-center justify-center shadow-[0_0_20px_rgba(255,63,108,0.2)] border border-[#ff3f6c]/30">
              <ShieldCheck size={24} className="text-[#ff3f6c]" />
            </div>
          </motion.div>
          <h2 className="text-3xl font-black serif text-white mb-3 tracking-wide">
            Admin Portal
          </h2>
          <p className="text-[#94A3B8] text-sm font-light">
            Authorized personnel only. Please verify your identity.
          </p>
        </div>

        <div className="p-8 pt-10">
          {/* Form */}
          <form onSubmit={handleSubmit} className="space-y-5">
            <div className="relative">
              <Mail size={18} className="absolute left-4 top-1/2 -translate-y-1/2 text-white/40" />
              <input
                type="email"
                placeholder="Admin Email Address"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
                className="w-full bg-white/5 border border-white/10 pl-12 pr-4 py-4 text-sm text-white placeholder-white/40 outline-none focus:border-[#ff3f6c] transition-colors"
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
                className="w-full bg-white/5 border border-white/10 pl-12 pr-4 py-4 text-sm text-white placeholder-white/40 outline-none focus:border-[#ff3f6c] transition-colors"
              />
            </div>

            <div className="flex justify-end pt-1">
              <a href="#" className="text-xs text-[#94A3B8] hover:text-[#ff3f6c] transition-colors">
                Recover Access?
              </a>
            </div>

            <button
              type="submit"
              className="w-full bg-[#ff3f6c] text-white font-black tracking-widest uppercase text-sm py-4 hover:bg-white hover:text-[#ff3f6c] transition-colors mt-4"
            >
              Authenticate
            </button>
          </form>

          {/* Navigation to User Auth */}
          <div className="mt-8 text-center border-t border-white/10 pt-6">
            <button
              onClick={onNavigateUserAuth}
              className="text-xs text-white/40 hover:text-white uppercase tracking-widest font-bold transition-colors"
            >
              ← Return to User Login
            </button>
          </div>
        </div>
      </div>
    </motion.div>
  );
};

export default AdminLoginPage;
