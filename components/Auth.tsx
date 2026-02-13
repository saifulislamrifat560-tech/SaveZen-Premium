import React, { useState, useRef } from 'react';
import { User } from '../types';
import Input from './Input';
import Button from './Button';
import { LogIn, UserPlus, ArrowDown, Check } from 'lucide-react';

interface AuthProps {
  onLogin: (user: User) => void;
}

export const Auth: React.FC<AuthProps> = ({ onLogin }) => {
  const [isLogin, setIsLogin] = useState(true);
  const authSectionRef = useRef<HTMLDivElement>(null);
  
  // Signup State
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [password, setPassword] = useState('');
  const [gender, setGender] = useState<'male' | 'female'>('male');

  // Login State
  const [loginPhone, setLoginPhone] = useState('');
  const [loginPassword, setLoginPassword] = useState('');
  const [error, setError] = useState('');

  const scrollToAuth = () => {
    authSectionRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  const handleSignup = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name || !email || !phone || !password) {
      setError('সব তথ্য পূরণ করুন');
      return;
    }

    // Fixed 3D Avatars (New URLs to ensure correct gender display)
    const maleAvatar = "https://cdn-icons-png.flaticon.com/512/4140/4140048.png";
    const femaleAvatar = "https://cdn-icons-png.flaticon.com/512/4140/4140047.png";

    const newUser: User = {
      name,
      email,
      phone,
      password,
      gender,
      budgetLimit: 50000, // Default budget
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

    if (storedUser.phone === loginPhone && storedUser.password === loginPassword) {
      onLogin(storedUser);
    } else {
      setError('ভুল ফোন নম্বর বা পাসওয়ার্ড');
    }
  };

  return (
    <div className="min-h-screen bg-[#0B1120] text-white overflow-x-hidden font-sans selection:bg-cyan-500/30">
      
      {/* Professional Dark Background Mesh */}
      <div className="fixed inset-0 w-full h-full overflow-hidden pointer-events-none z-0">
          {/* Subtle Deep Glows */}
          <div className="absolute top-[-30%] left-[50%] transform -translate-x-1/2 w-[800px] h-[800px] bg-indigo-900/20 rounded-full blur-[150px] animate-pulse duration-[8000ms]"></div>
          <div className="absolute bottom-[-20%] right-[-10%] w-[600px] h-[600px] bg-cyan-900/10 rounded-full blur-[120px]"></div>
          
          {/* Noise Texture for Premium Feel */}
          <div className="absolute inset-0 bg-[url('https://grainy-gradients.vercel.app/noise.svg')] opacity-[0.07]"></div>
      </div>

      {/* SECTION 1: HERO LANDING */}
      <section className="relative z-10 min-h-screen flex flex-col items-center justify-center p-6 text-center">
        
        <div className="mb-10 animate-fade-in-down flex flex-col items-center">
             {/* Logo Removed as requested */}

             {/* Website Name (Smaller Size) */}
            <h1 className="text-6xl md:text-8xl font-bold tracking-tighter text-white mb-6 drop-shadow-2xl">
              SaveZen
            </h1>
            
            <div className="inline-flex items-center gap-2 px-6 py-2.5 rounded-full bg-white/5 border border-white/10 backdrop-blur-md shadow-lg hover:bg-white/10 transition-colors">
               <div className="w-2 h-2 rounded-full bg-cyan-400 animate-pulse"></div>
               <span className="text-gray-300 font-medium tracking-wide text-sm uppercase">Premium Finance Suite</span>
            </div>
        </div>

        <h2 className="text-3xl md:text-5xl font-bold text-slate-200 mb-8 leading-tight max-w-4xl">
          অর্থের সঠিক ব্যবস্থাপনা <br className="hidden md:block" />
          <span className="text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 via-indigo-400 to-purple-400">
             এখন আপনার হাতে
          </span>
        </h2>

        <p className="text-gray-500 text-lg md:text-xl max-w-2xl mb-12 font-light leading-relaxed">
          সেভজেন - আপনার ব্যক্তিগত আর্থিক সহকারী। নিরাপদ, স্মার্ট এবং সম্পূর্ণ বাংলায়।
        </p>

        <button 
          onClick={scrollToAuth}
          className="group flex flex-col items-center gap-4 text-cyan-500 hover:text-cyan-400 transition-colors cursor-pointer"
        >
          <span className="text-sm font-semibold uppercase tracking-[0.2em] opacity-80 group-hover:opacity-100 transition-opacity">শুরু করুন</span>
          <div className="p-4 rounded-full bg-gray-900 border border-gray-800 shadow-2xl group-hover:border-cyan-500/50 group-hover:shadow-cyan-500/20 transition-all duration-500 animate-bounce">
            <ArrowDown size={24} />
          </div>
        </button>
      </section>

      {/* SECTION 2: AUTH FORM */}
      <section ref={authSectionRef} className="relative z-10 min-h-screen flex items-center justify-center p-4 py-20 bg-[#0B1120]/40 backdrop-blur-sm">
        
        <div className="w-full max-w-md relative">
            {/* Background Glow behind form */}
            <div className="absolute inset-0 bg-gradient-to-tr from-cyan-900/20 to-indigo-900/20 rounded-[3rem] blur-3xl transform scale-95 translate-y-4 -z-10 opacity-50"></div>
            
            <div className="glass-card p-8 md:p-10 rounded-[2.5rem] shadow-2xl border border-white/10 bg-[#0F172A]/80 backdrop-blur-xl">
            
            <div className="text-center mb-10">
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
                    placeholder="ফোন নম্বর" 
                    value={loginPhone}
                    onChange={(e) => setLoginPhone(e.target.value)}
                    type="tel"
                    className="bg-slate-900/50 border-white/10 focus:bg-slate-900 focus:border-cyan-500/50 transition-all h-14"
                />
                <Input 
                    placeholder="পাসওয়ার্ড" 
                    type="password"
                    value={loginPassword}
                    onChange={(e) => setLoginPassword(e.target.value)}
                    className="bg-slate-900/50 border-white/10 focus:bg-slate-900 focus:border-cyan-500/50 transition-all h-14"
                />
                <Button type="submit" fullWidth className="py-4 text-lg font-bold shadow-cyan-900/20 h-14 mt-4 bg-gradient-to-r from-cyan-600 to-indigo-600 hover:from-cyan-500 hover:to-indigo-500">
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
                <form onSubmit={handleSignup} className="space-y-5">
                <Input 
                    placeholder="আপনার নাম" 
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    className="bg-slate-900/50 border-white/10 focus:bg-slate-900 focus:border-cyan-500/50 transition-all"
                />
                
                {/* Gender Selection */}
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
                    placeholder="ফোন নম্বর" 
                    type="tel"
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    className="bg-slate-900/50 border-white/10 focus:bg-slate-900 focus:border-cyan-500/50 transition-all"
                />
                <Input 
                    placeholder="পাসওয়ার্ড" 
                    type="password"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    className="bg-slate-900/50 border-white/10 focus:bg-slate-900 focus:border-cyan-500/50 transition-all"
                />
                <Button type="submit" fullWidth className="py-4 text-lg font-bold shadow-cyan-900/20 mt-2 bg-gradient-to-r from-cyan-600 to-indigo-600 hover:from-cyan-500 hover:to-indigo-500">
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
      </section>

    </div>
  );
};