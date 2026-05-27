"use client";

import React, { useState } from 'react';
import { Mail, Lock,  ArrowRight, Loader2 } from 'lucide-react';

export const LoginForm = () => {
  const [isLoading, setIsLoading] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);
    setTimeout(() => setIsLoading(false), 2000); // Fake Loading
  };

  return (
    <form className="space-y-5" onSubmit={handleSubmit}>
      {/* Email Input */}
      <div className="space-y-2">
        <label className="text-xs font-bold text-slate-400 uppercase tracking-widest ml-1">Email Address</label>
        <div className="relative group">
          <Mail className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-500 group-focus-within:text-indigo-400 transition-colors" size={18} />
          <input 
            type="email" 
            placeholder="name@company.com"
            className="w-full bg-white/[0.03] border border-white/10 rounded-2xl py-4 pl-12 pr-4 text-white placeholder:text-slate-600 outline-none focus:border-indigo-500/50 focus:bg-indigo-500/5 transition-all"
          />
        </div>
      </div>

      {/* Password Input */}
      <div className="space-y-2">
        <div className="flex justify-between items-center px-1">
          <label className="text-xs font-bold text-slate-400 uppercase tracking-widest">Password</label>
          <a href="#" className="text-[10px] font-bold text-indigo-400 hover:text-indigo-300">Forgot?</a>
        </div>
        <div className="relative group">
          <Lock className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-500 group-focus-within:text-indigo-400 transition-colors" size={18} />
          <input 
            type="password" 
            placeholder="••••••••"
            className="w-full bg-white/[0.03] border border-white/10 rounded-2xl py-4 pl-12 pr-4 text-white placeholder:text-slate-600 outline-none focus:border-indigo-500/50 focus:bg-indigo-500/5 transition-all"
          />
        </div>
      </div>

      <div className="flex items-center gap-2 px-1 py-2">
        <input type="checkbox" className="w-4 h-4 rounded border-white/10 bg-white/5 accent-indigo-500" id="remember" />
        <label htmlFor="remember" className="text-xs text-slate-400 cursor-pointer">Remember this device</label>
      </div>

      {/* Login Button */}
      <button 
        disabled={isLoading}
        className="relative w-full group overflow-hidden rounded-2xl bg-gradient-to-r from-indigo-600 to-purple-600 p-[1px] font-bold text-white transition-all active:scale-95 disabled:opacity-70"
      >
        <div className="relative flex items-center justify-center gap-2 py-4 bg-[#0A0A0A] group-hover:bg-transparent transition-all rounded-[15px]">
          {isLoading ? <Loader2 className="animate-spin" size={18} /> : (
            <>
              Sign In to Virexa <ArrowRight size={18} className="group-hover:translate-x-1 transition-transform" />
            </>
          )}
        </div>
      </button>

      {/* Divider */}
      <div className="relative py-4 flex items-center gap-4">
        <div className="h-px flex-1 bg-white/5" />
        <span className="text-[10px] font-bold text-slate-600 uppercase tracking-[0.2em]">OR CONTINUE WITH</span>
        <div className="h-px flex-1 bg-white/5" />
      </div>

      {/* Social Logins */}
      <div className="grid grid-cols-2 gap-4">
        <button type="button" className="flex items-center justify-center gap-2 py-3.5 bg-white/5 border border-white/10 rounded-2xl text-white text-xs font-bold hover:bg-white/10 transition-all">
          {/* <Chrome size={16} /> Google */}
        </button>
        <button type="button" className="flex items-center justify-center gap-2 py-3.5 bg-white/5 border border-white/10 rounded-2xl text-white text-xs font-bold hover:bg-white/10 transition-all">
          {/* <Github size={16} /> GitHub */}
        </button>
      </div>
    </form>
  );
};

export default LoginForm;