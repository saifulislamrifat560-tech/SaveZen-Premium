import React, { useState } from 'react';
import { User } from '../types';
import Input from './Input';
import Button from './Button';
import { LogIn, UserPlus, Check, Globe } from 'lucide-react';

interface AuthProps {
  onLogin: (user: User) => void;
}

// Custom Premium Wallet Logo Component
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
    
    {/* Back Card (Credit Card sticking out) */}
    <rect 
        x="25" y="20" width="50" height="35" rx="4" 
        transform="rotate(-5 50 50)"
        fill="rgba(34, 211, 238, 0.2)" 
        stroke="url(#walletGradient)" 
        strokeWidth="2"
    />

    {/* Wallet Body Main Shape */}
    <path 
      d="M15 45 C15 38, 85 38, 85 45 V80 C85 88, 15 88, 15 80 Z" 
      fill="rgba(15, 23, 42, 0.8)" 
      stroke="url(#walletGradient)" 
      strokeWidth="3"
      filter="url(#glow)"
    />

    {/* Wallet Flap/Detail */}
    <path 
      d="M15 45 C15 35, 85 35, 85 45 V55 H15 V45 Z" 
      fill="url(#walletGradient)" 
      opacity="0.3"
    />

    {/* Lock/Button */}
    <circle cx="50" cy="62" r="6" fill="#0B1120" stroke="url(#walletGradient)" strokeWidth="2" />
    <circle cx="50" cy="62" r="2" fill="#22d3ee" />
  </svg>
);

export const Auth: React.FC<AuthProps> = ({ onLogin }) => {
  const [isLogin, setIsLogin] = useState(true);
  
  // Signup State
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [password, setPassword] = useState('');
  const [gender, setGender] = useState<'male' | 'female'>('male');

  // Login State
  const [loginEmail, setLoginEmail] = useState('');
  const [loginPassword, setLoginPassword] = useState('');
  const [error, setError] = useState('');

  const handleSignup = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name || !email || !phone || !password) {
      setError('সব তথ্য পূরণ করুন');
      return;
    }

    // Phone number validation: Must be exactly 11 digits
    if (phone.length !== 11 || !/^\d+$/.test(phone)) {
      setError('ফোন নম্বর অবশ্যই ১১ সংখ্যার হতে হবে (যেমন: 01xxxxxxxxx)');
      return;
    }

    const maleAvatar = "https://cdn-icons-png.flaticon.com/512/4140/4140048.png";
    const femaleAvatar = "https://cdn-icons-png.flaticon.com/512/4140/4140047.png";

    const newUser: User = {
      name,
      email,
      phone,
      password,
      gender,
      budgetLimit: 50000, 
      avatar: gender === 'male' ? maleAvatar : femaleAvatar
    };

    localStorage.setItem('finzen_user', JSON.stringify(newUser));
    onLogin(newUser);
  };

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    const storedUserStr = localStorage.getItem('finzen_user');
    
    if (!storedUserStr) {
      setError('ব্যবহারকারী খুঁজে পাওয়া যায়নি। অনুগ্রহ করে সাইন আপ করুন।');
      return;
    }

    const storedUser: User = JSON.parse(storedUserStr);

    if (storedUser.email === loginEmail && storedUser.password === loginPassword) {
      onLogin(storedUser);
    } else {
      setError('ভুল ইমেইল বা পাসওয়ার্ড');
    }
  };

  return (
    <div className="min-h-screen bg-[#0B1120] text-white overflow-x-hidden font-sans selection:bg-cyan-500/30 flex flex-col">
      
      {/* Background Mesh */}
      <div className="fixed inset-0 w-full h-full overflow-hidden pointer-events-none z-0">
          <div className="absolute top-[-30%] left-[50%] transform -translate-x-1/2 w-[800px] h-[800px] bg-indigo-900/20 rounded-full blur-[150px] animate-pulse duration-[8000ms]"></div>
          <div className="absolute bottom-[-20%] right-[-10%] w-[600px] h-[600px] bg-cyan-900/10 rounded-full blur-[120px]"></div>
          <div className="absolute inset-0 bg-[url('https://grainy-gradients.vercel.app/noise.svg')] opacity-[0.07]"></div>
      </div>

      {/* Main Content: Split Layout */}
      <div className="flex-1 w-full max-w-7xl mx-auto flex flex-col lg:flex-row items-center justify-center relative z-10 px-4 py-8 md:py-0 gap-10 lg:gap-0">
        
        {/* Left Side: Hero Text */}
        <div className="w-full lg:w-1/2 flex flex-col items-center lg:items-start text-center lg:text-left justify-center space-y-6 pt-10 lg:pt-0 lg:pr-10">
            <div className="animate-fade-in-down flex flex-col lg:flex-row items-center gap-4">
                <LogoLarge />
                <h1 className="text-6xl md:text-7xl lg:text-8xl font-bold tracking-tighter text-white drop-shadow-2xl">
                SaveZen
                </h1>
            </div>
            
            <div className="inline-flex items-center gap-2 px-6 py-2.5 rounded-full bg-white/5 border border-white/10 backdrop-blur-md shadow-lg animate-fade-in-up">
              <div className="w-2 h-2 rounded-full bg-cyan-400 animate-pulse"></div>
              <span className="text-gray-300 font-medium tracking-wide text-sm uppercase">Premium Finance Suite</span>
            </div>

            <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-slate-200 leading-tight">
            অর্থের সঠিক ব্যবস্থাপনা <br className="hidden md:block" />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 via-indigo-400 to-purple-400">
                এখন আপনার হাতে
            </span>
            </h2>

            <p className="text-gray-400 text-lg md:text-xl font-light leading-relaxed max-w-lg mx-auto lg:mx-0">
            সেভজেন - আপনার ব্যক্তিগত আর্থিক সহকারী। নিরাপদ, স্মার্ট এবং সম্পূর্ণ বাংলায়।
            </p>
        </div>

        {/* Right Side: Auth Form */}
        <div className="w-full lg:w-1/2 flex items-center justify-center lg:justify-end">
            <div className="w-full max-w-md glass-card p-8 md:p-10 rounded-[2.5rem] shadow-2xl border border-white/10 bg-[#0F172A]/80 backdrop-blur-xl relative">
                
                <div className="text-center mb-8">
                    <h3 className="text-3xl font-bold text-white mb-3 tracking-tight">
                    {isLogin ? 'স্বাগতম' : 'নতুন একাউন্ট'}
                    </h3>
                    <p className="text-gray-500 text-sm">
                    {isLogin ? 'সেভজেন ড্যাশবোর্ডে প্রবেশ করুন' : 'আপনার আর্থিক যাত্রা শুরু করুন'}
                    </p>
                </div>

                {error && (
                    <div className="bg-red-900/20 border border-red-500/20 text-red-300 px-4 py-3 rounded-xl mb-6 text-sm text-center flex items-center justify-center gap-2 animate-pulse">
                    <span>⚠️</span> {error}
                    </div>
                )}

                {isLogin ? (
                    <form onSubmit={handleLogin} className="space-y-6">
                    <Input 
                        placeholder="ইমেইল" 
                        value={loginEmail}
                        onChange={(e) => setLoginEmail(e.target.value)}
                        type="email"
                        className="bg-slate-900/50 border-white/10 focus:bg-slate-900 focus:border-cyan-500/50 transition-all h-14"
                    />
                    <Input 
                        placeholder="পাসওয়ার্ড" 
                        type="password"
                        value={loginPassword}
                        onChange={(e) => setLoginPassword(e.target.value)}
                        className="bg-slate-900/50 border-white/10 focus:bg-slate-900 focus:border-cyan-500/50 transition-all h-14"
                    />
                    
                    <Button type="submit" fullWidth className="py-4 text-lg font-bold shadow-cyan-900/20 h-14 mt-2 bg-gradient-to-r from-cyan-600 to-indigo-600 hover:from-cyan-500 hover:to-indigo-500">
                        <LogIn size={20} />
                        লগ ইন
                    </Button>
                    
                    <div className="text-center mt-6">
                        <p className="text-gray-500 text-sm">
                        একাউন্ট নেই? <button type="button" onClick={() => { setIsLogin(false); setError(''); }} className="text-cyan-500 font-bold hover:text-cyan-400 transition-colors ml-1">সাইন আপ করুন</button>
                        </p>
                    </div>
                    </form>
                ) : (
                    <form onSubmit={handleSignup} className="space-y-4">
                    <Input 
                        placeholder="আপনার নাম" 
                        value={name}
                        onChange={(e) => setName(e.target.value)}
                        className="bg-slate-900/50 border-white/10 focus:bg-slate-900 focus:border-cyan-500/50 transition-all"
                    />
                    
                    <div className="grid grid-cols-2 gap-4">
                        <button
                            type="button"
                            onClick={() => setGender('male')}
                            className={`flex items-center justify-center gap-2 p-3 rounded-xl border transition-all ${
                                gender === 'male' 
                                ? 'bg-cyan-900/20 border-cyan-500/50 text-cyan-300' 
                                : 'bg-slate-900/50 border-white/10 text-gray-500 hover:bg-slate-900 hover:text-gray-300'
                            }`}
                        >
                            {gender === 'male' && <Check size={16} />}
                            পুরুষ
                        </button>
                        <button
                            type="button"
                            onClick={() => setGender('female')}
                            className={`flex items-center justify-center gap-2 p-3 rounded-xl border transition-all ${
                                gender === 'female' 
                                ? 'bg-purple-900/20 border-purple-500/50 text-purple-300' 
                                : 'bg-slate-900/50 border-white/10 text-gray-500 hover:bg-slate-900 hover:text-gray-300'
                            }`}
                        >
                            {gender === 'female' && <Check size={16} />}
                            মহিলা
                        </button>
                    </div>

                    <Input 
                        placeholder="ইমেইল" 
                        type="email"
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        className="bg-slate-900/50 border-white/10 focus:bg-slate-900 focus:border-cyan-500/50 transition-all"
                    />
                    <Input 
                        placeholder="ফোন নম্বর (১১ সংখ্যা)" 
                        type="tel"
                        value={phone}
                        onChange={(e) => setPhone(e.target.value)}
                        className="bg-slate-900/50 border-white/10 focus:bg-slate-900 focus:border-cyan-500/50 transition-all"
                        maxLength={11}
                    />
                    <Input 
                        placeholder="পাসওয়ার্ড" 
                        type="password"
                        value={password}
                        onChange={(e) => setPassword(e.target.value)}
                        className="bg-slate-900/50 border-white/10 focus:bg-slate-900 focus:border-cyan-500/50 transition-all"
                    />
                    
                    <Button type="submit" fullWidth className="py-4 text-lg font-bold shadow-cyan-900/20 mt-1 bg-gradient-to-r from-cyan-600 to-indigo-600 hover:from-cyan-500 hover:to-indigo-500">
                        <UserPlus size={20} />
                        সাইন আপ
                    </Button>

                    <div className="text-center mt-6">
                        <p className="text-gray-500 text-sm">
                        আগেই একাউন্ট আছে? <button type="button" onClick={() => { setIsLogin(true); setError(''); }} className="text-cyan-500 font-bold hover:text-cyan-400 transition-colors ml-1">লগ ইন করুন</button>
                        </p>
                    </div>
                    </form>
                )}
            </div>
        </div>
      </div>

      {/* Developer Footer */}
      <footer className="w-full py-6 relative z-20 flex justify-center items-center gap-2 text-gray-500 text-sm bg-black/20 backdrop-blur-sm">
        <span>Developed by</span>
        <a 
          href="https://rifat-hassan-premium-link-in-bio-wy.vercel.app/" 
          target="_blank" 
          rel="noopener noreferrer" 
          className="flex items-center gap-2 hover:text-cyan-400 transition-colors font-medium group"
        >
           <span className="group-hover:underline decoration-cyan-400/50 underline-offset-4">Saiful Islam Rifat</span>
           <div className="p-1.5 bg-white/5 rounded-full text-cyan-400 border border-white/10 group-hover:bg-cyan-400 group-hover:text-white transition-all shadow-lg">
              <Globe size={14} />
           </div>
        </a>
      </footer>

    </div>
  );
};