import React, { useState } from 'react';
import { User } from '../types';
import Input from './Input';
import Button from './Button';
import { supabase } from '../services/supabase';
import { LogIn, UserPlus, Check, Globe, Loader2 } from 'lucide-react';

interface AuthProps {
  onLogin: (user: User) => void;
}

const LogoLarge = () => (
  <svg width="120" height="120" viewBox="0 0 100 100" fill="none" xmlns="http://www.w3.org/2000/svg" className="drop-shadow-2xl">
    <defs>
      <linearGradient id="walletGradient" x1="0%" y1="0%" x2="100%" y2="100%">
        <stop offset="0%" stopColor="#22d3ee" />
        <stop offset="100%" stopColor="#818cf8" />
      </linearGradient>
      <filter id="glow" x="-20%" y="-20%" width="140%" height="140%">
        <feGaussianBlur stdDeviation="3" result="blur" />
        <feComposite in="SourceGraphic" in2="blur" operator="over" />
      </filter>
    </defs>
    <rect x="25" y="20" width="50" height="35" rx="4" transform="rotate(-5 50 50)" fill="rgba(34, 211, 238, 0.2)" stroke="url(#walletGradient)" strokeWidth="2" />
    <path d="M15 45 C15 38, 85 38, 85 45 V80 C85 88, 15 88, 15 80 Z" fill="rgba(15, 23, 42, 0.8)" stroke="url(#walletGradient)" strokeWidth="3" filter="url(#glow)" />
    <path d="M15 45 C15 35, 85 35, 85 45 V55 H15 V45 Z" fill="url(#walletGradient)" opacity="0.3" />
    <circle cx="50" cy="62" r="6" fill="#0B1120" stroke="url(#walletGradient)" strokeWidth="2" />
    <circle cx="50" cy="62" r="2" fill="#22d3ee" />
  </svg>
);

export const Auth: React.FC<AuthProps> = () => {
  const [isLogin, setIsLogin] = useState(true);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  // Fields
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [password, setPassword] = useState('');
  const [gender, setGender] = useState<'male' | 'female'>('male');

  const handleSignup = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    if (!name || !email || !phone || !password) {
      setError('সব তথ্য পূরণ করুন');
      return;
    }

    if (phone.length !== 11) {
      setError('ফোন নম্বর অবশ্যই ১১ সংখ্যার হতে হবে');
      return;
    }

    setLoading(true);
    try {
      const maleAvatar = "https://cdn-icons-png.flaticon.com/512/4140/4140048.png";
      const femaleAvatar = "https://cdn-icons-png.flaticon.com/512/4140/4140047.png";
      const avatar = gender === 'male' ? maleAvatar : femaleAvatar;

      const { data, error: signUpError } = await supabase.auth.signUp({
        email,
        password,
      });

      if (signUpError) throw signUpError;

      if (data.user) {
        // Create profile
        const { error: profileError } = await supabase.from('profiles').insert([
          {
            id: data.user.id,
            name,
            phone,
            gender,
            avatar,
            budget_limit: 50000
          }
        ]);
        if (profileError) throw profileError;
      }
    } catch (err: any) {
      setError(err.message || 'সাইন আপ ব্যর্থ হয়েছে');
    } finally {
      setLoading(false);
    }
  };

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    if (!email || !password) {
      setError('ইমেইল এবং পাসওয়ার্ড প্রদান করুন');
      return;
    }

    setLoading(true);
    try {
      const { error: loginError } = await supabase.auth.signInWithPassword({
        email,
        password,
      });
      if (loginError) throw loginError;
    } catch (err: any) {
      setError('ভুল ইমেইল বা পাসওয়ার্ড');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-[#0B1120] text-white overflow-x-hidden flex flex-col">
      <div className="fixed inset-0 w-full h-full overflow-hidden pointer-events-none z-0">
          <div className="absolute top-[-30%] left-[50%] transform -translate-x-1/2 w-[800px] h-[800px] bg-indigo-900/20 rounded-full blur-[150px] animate-pulse duration-[8000ms]"></div>
          <div className="absolute bottom-[-20%] right-[-10%] w-[600px] h-[600px] bg-cyan-900/10 rounded-full blur-[120px]"></div>
          <div className="absolute inset-0 bg-[url('https://grainy-gradients.vercel.app/noise.svg')] opacity-[0.07]"></div>
      </div>

      <div className="flex-1 w-full max-w-7xl mx-auto flex flex-col lg:flex-row items-center justify-center relative z-10 px-4 py-8 gap-10">
        <div className="w-full lg:w-1/2 flex flex-col items-center lg:items-start text-center lg:text-left justify-center space-y-6 pt-10 lg:pr-10">
            <div className="flex flex-col lg:flex-row items-center gap-4">
                <LogoLarge />
                <h1 className="text-6xl md:text-7xl lg:text-8xl font-bold tracking-tighter text-white drop-shadow-2xl">SaveZen</h1>
            </div>
            <div className="inline-flex items-center gap-2 px-6 py-2.5 rounded-full bg-white/5 border border-white/10 backdrop-blur-md shadow-lg">
              <div className="w-2 h-2 rounded-full bg-cyan-400 animate-pulse"></div>
              <span className="text-gray-300 font-medium tracking-wide text-sm uppercase">Cloud Finance Suite</span>
            </div>
            <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-slate-200 leading-tight">
            অর্থের সঠিক ব্যবস্থাপনা <br className="hidden md:block" />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 via-indigo-400 to-purple-400">এখন সুপাবেস ক্লাউডে</span>
            </h2>
            <p className="text-gray-400 text-lg md:text-xl font-light leading-relaxed max-w-lg">
            সেভজেন - আপনার নিরাপদ আর্থিক ক্লাউড। যেকোনো ডিভাইস থেকে অ্যাক্সেস করুন।
            </p>
        </div>

        <div className="w-full lg:w-1/2 flex items-center justify-center lg:justify-end">
            <div className="w-full max-w-md glass-card p-8 md:p-10 rounded-[2.5rem] shadow-2xl border border-white/10 bg-[#0F172A]/80 backdrop-blur-xl">
                <div className="text-center mb-8">
                    <h3 className="text-3xl font-bold text-white mb-3 tracking-tight">{isLogin ? 'স্বাগতম' : 'নতুন একাউন্ট'}</h3>
                    <p className="text-gray-500 text-sm">{isLogin ? 'আপনার ক্লাউড ড্যাশবোর্ডে প্রবেশ করুন' : 'আপনার আর্থিক যাত্রা শুরু করুন'}</p>
                </div>

                {error && (
                    <div className="bg-red-900/20 border border-red-500/20 text-red-300 px-4 py-3 rounded-xl mb-6 text-sm text-center flex items-center justify-center gap-2">
                    <span>⚠️</span> {error}
                    </div>
                )}

                <form onSubmit={isLogin ? handleLogin : handleSignup} className="space-y-4">
                    {!isLogin && (
                      <>
                        <Input placeholder="আপনার নাম" value={name} onChange={e => setName(e.target.value)} />
                        <div className="grid grid-cols-2 gap-4">
                            <button type="button" onClick={() => setGender('male')} className={`flex items-center justify-center gap-2 p-3 rounded-xl border transition-all ${gender === 'male' ? 'bg-cyan-900/20 border-cyan-500/50 text-cyan-300' : 'bg-slate-900/50 border-white/10 text-gray-500'}`}>{gender === 'male' && <Check size={16} />}পুরুষ</button>
                            <button type="button" onClick={() => setGender('female')} className={`flex items-center justify-center gap-2 p-3 rounded-xl border transition-all ${gender === 'female' ? 'bg-purple-900/20 border-purple-500/50 text-purple-300' : 'bg-slate-900/50 border-white/10 text-gray-500'}`}>{gender === 'female' && <Check size={16} />}মহিলা</button>
                        </div>
                        <Input placeholder="ফোন নম্বর (১১ সংখ্যা)" value={phone} onChange={e => setPhone(e.target.value)} maxLength={11} />
                      </>
                    )}
                    
                    <Input placeholder="ইমেইল" value={email} onChange={e => setEmail(e.target.value)} type="email" />
                    <Input placeholder="পাসওয়ার্ড" value={password} onChange={e => setPassword(e.target.value)} type="password" />
                    
                    <Button type="submit" fullWidth disabled={loading} className="py-4 text-lg font-bold bg-gradient-to-r from-cyan-600 to-indigo-600">
                        {loading ? <Loader2 className="animate-spin" /> : (isLogin ? <LogIn /> : <UserPlus />)}
                        {isLogin ? 'লগ ইন' : 'সাইন আপ'}
                    </Button>
                    
                    <div className="text-center mt-6">
                        <p className="text-gray-500 text-sm">
                        {isLogin ? 'একাউন্ট নেই?' : 'আগেই একাউন্ট আছে?'}
                        <button type="button" onClick={() => { setIsLogin(!isLogin); setError(''); }} className="text-cyan-500 font-bold hover:text-cyan-400 ml-1">
                          {isLogin ? 'সাইন আপ করুন' : 'লগ ইন করুন'}
                        </button>
                        </p>
                    </div>
                </form>
            </div>
        </div>
      </div>

      <footer className="w-full py-6 flex justify-center items-center gap-2 text-gray-500 text-sm bg-black/20 backdrop-blur-sm">
        <span>Developed by</span>
        <a href="https://rifat-hassan-premium-link-in-bio-wy.vercel.app/" target="_blank" rel="noopener noreferrer" className="flex items-center gap-2 hover:text-cyan-400 font-medium group">
           <span className="group-hover:underline decoration-cyan-400/50 underline-offset-4">Saiful Islam Rifat</span>
           <div className="p-1.5 bg-white/5 rounded-full text-cyan-400 border border-white/10 group-hover:bg-cyan-400 group-hover:text-white transition-all shadow-lg"><Globe size={14} /></div>
        </a>
      </footer>
    </div>
  );
};