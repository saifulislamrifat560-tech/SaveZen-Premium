import React, { useState } from 'react';
import { User } from '../types';
import Input from './Input';
import Button from './Button';
import { Camera, LogOut, Save } from 'lucide-react';

interface SettingsProps {
  user: User;
  onUpdateUser: (u: User) => void;
  onLogout: () => void;
}

export const Settings: React.FC<SettingsProps> = ({ user, onUpdateUser, onLogout }) => {
  const [name, setName] = useState(user.name);
  const [password, setPassword] = useState(user.password);
  const [showPassword, setShowPassword] = useState(false);
  const [budget, setBudget] = useState(user.budgetLimit.toString());

  const handleImageUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        onUpdateUser({ ...user, avatar: reader.result as string });
      };
      reader.readAsDataURL(file);
    }
  };

  const handleSave = () => {
    onUpdateUser({
      ...user,
      name,
      password,
      budgetLimit: parseFloat(budget) || user.budgetLimit
    });
    alert('তথ্য সফলভাবে আপডেট হয়েছে!');
  };

  return (
    <div className="pb-24">
        <h2 className="text-2xl font-bold mb-6">সেটিংস</h2>

        <div className="glass-card p-6 rounded-2xl space-y-6">
            {/* Profile Image */}
            <div className="flex flex-col items-center">
                <div className="relative w-32 h-32 mb-4">
                    <img 
                        src={user.avatar || "https://picsum.photos/400/400"} 
                        alt="Profile" 
                        className="w-full h-full object-cover rounded-2xl border-2 border-white/10"
                    />
                    <label className="absolute bottom-[-10px] right-[-10px] bg-cyan-600 p-2 rounded-xl cursor-pointer shadow-lg hover:bg-cyan-500 transition">
                        <Camera size={20} className="text-white" />
                        <input type="file" accept="image/*" className="hidden" onChange={handleImageUpload} />
                    </label>
                </div>
                <p className="text-gray-400 text-sm">প্রোফাইল ছবি পরিবর্তন করুন</p>
            </div>

            {/* Fields */}
            <div className="space-y-4">
                <Input 
                    label="নাম" 
                    value={name} 
                    onChange={e => setName(e.target.value)} 
                />
                
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <Input 
                        label="ইমেইল (পরিবর্তনযোগ্য নয়)" 
                        value={user.email} 
                        readOnly 
                        className="opacity-50 cursor-not-allowed bg-slate-800"
                    />
                    <Input 
                        label="ফোন নম্বর (পরিবর্তনযোগ্য নয়)" 
                        value={user.phone} 
                        readOnly 
                        className="opacity-50 cursor-not-allowed bg-slate-800"
                    />
                </div>

                <Input 
                    label="মাসিক বাজেটের সীমা" 
                    type="number"
                    value={budget} 
                    onChange={e => setBudget(e.target.value)} 
                />

                <div className="relative">
                    <Input 
                        label="পাসওয়ার্ড" 
                        type={showPassword ? "text" : "password"} 
                        value={password} 
                        onChange={e => setPassword(e.target.value)} 
                    />
                    <button 
                        type="button"
                        onClick={() => setShowPassword(!showPassword)}
                        className="absolute right-4 top-[38px] text-xs text-cyan-400 hover:underline"
                    >
                        {showPassword ? "লুকান" : "দেখুন"}
                    </button>
                </div>
            </div>

            {/* Actions */}
            <div className="pt-4 flex flex-col gap-4">
                <Button onClick={handleSave} fullWidth>
                    <Save size={18} />
                    পরিবর্তন সংরক্ষণ করুন
                </Button>
                
                <Button onClick={onLogout} variant="ghost" fullWidth className="text-red-400 border-red-500/20 hover:bg-red-500/10">
                    <LogOut size={18} />
                    লগ আউট
                </Button>
            </div>
        </div>
    </div>
  );
};