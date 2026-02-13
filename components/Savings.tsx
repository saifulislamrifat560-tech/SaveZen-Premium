import React, { useState } from 'react';
import { SavingsItem } from '../types';
import Input from './Input';
import Button from './Button';
import { PiggyBank, Plus, Trash2, Wallet, Calendar, Hash } from 'lucide-react';

interface SavingsProps {
  savings: SavingsItem[];
  onAddSavings: (s: SavingsItem) => void;
  onDeleteSavings: (id: string) => void;
}

export const Savings: React.FC<SavingsProps> = ({ savings, onAddSavings, onDeleteSavings }) => {
  const [amount, setAmount] = useState('');
  const [note, setNote] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!amount) return;

    onAddSavings({
      id: Date.now().toString(),
      amount: parseFloat(amount),
      note: note || 'সাধারণ সঞ্চয়',
      date: new Date().toISOString().split('T')[0]
    });
    setAmount('');
    setNote('');
  };

  const totalSavings = savings.reduce((sum, s) => sum + s.amount, 0);
  
  // Calculate this month's savings
  const currentMonth = new Date().toISOString().slice(0, 7); // YYYY-MM
  const monthlySavings = savings
    .filter(s => s.date.startsWith(currentMonth))
    .reduce((sum, s) => sum + s.amount, 0);

  const totalCount = savings.length;

  return (
    <div className="pb-24">
       <div className="flex items-center gap-3 mb-6">
         <div className="p-3 bg-cyan-500/20 rounded-full text-cyan-400">
            <PiggyBank size={28} />
         </div>
         <div>
            <h2 className="text-2xl font-bold">আমার সঞ্চয়</h2>
            <p className="text-gray-400 text-sm">ভবিষ্যতের জন্য জমাকৃত অর্থ</p>
         </div>
       </div>

       {/* Summary Cards */}
       <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-8">
        <div className="glass-card p-6 rounded-2xl relative overflow-hidden">
            <div className="absolute right-0 top-0 p-4 opacity-10"><Wallet size={64} /></div>
            <p className="text-gray-400 text-sm">মোট সঞ্চয়</p>
            <h3 className="text-3xl font-bold mt-1 text-cyan-400">৳ {totalSavings.toLocaleString()}</h3>
        </div>
        <div className="glass-card p-6 rounded-2xl relative overflow-hidden">
            <div className="absolute right-0 top-0 p-4 opacity-10 text-green-400"><Calendar size={64} /></div>
            <p className="text-green-400/80 text-sm">এই মাসে জমা</p>
            <h3 className="text-3xl font-bold mt-1 text-green-400">৳ {monthlySavings.toLocaleString()}</h3>
        </div>
        <div className="glass-card p-6 rounded-2xl relative overflow-hidden">
            <div className="absolute right-0 top-0 p-4 opacity-10 text-purple-400"><Hash size={64} /></div>
            <p className="text-purple-400/80 text-sm">মোট জমার সংখ্যা</p>
            <h3 className="text-3xl font-bold mt-1 text-purple-400">{totalCount} টি</h3>
        </div>
      </div>

       <div className="glass-card p-6 rounded-2xl mb-8">
         <h3 className="text-lg font-semibold mb-4 text-cyan-400">টাকা জমা করুন</h3>
         <form onSubmit={handleSubmit} className="flex flex-col md:flex-row gap-4 items-end">
            <Input 
                type="number" 
                placeholder="পরিমাণ" 
                value={amount}
                onChange={e => setAmount(e.target.value)}
                className="w-full"
            />
             <Input 
                type="text" 
                placeholder="উদ্দেশ্য (ঐচ্ছিক)" 
                value={note}
                onChange={e => setNote(e.target.value)}
                className="w-full"
            />
            <div className="w-full md:w-auto">
                <Button type="submit" fullWidth>
                    <Plus size={18} /> জমা
                </Button>
            </div>
         </form>
       </div>

       <div className="space-y-3">
          <h3 className="text-lg font-semibold mb-2">সঞ্চয়ের ইতিহাস</h3>
          {savings.length === 0 ? (
              <p className="text-center text-gray-500">এখনও কোনো সঞ্চয় নেই</p>
          ) : (
            savings.slice().reverse().map(s => (
                <div key={s.id} className="glass-card p-4 rounded-xl flex items-center justify-between group hover:bg-white/5 transition-colors">
                    <div>
                        <p className="font-medium text-white">{s.note}</p>
                        <p className="text-xs text-gray-400">{s.date}</p>
                    </div>
                    <div className="flex items-center gap-4">
                        <span className="font-bold text-cyan-400">+ ৳{s.amount}</span>
                        <button 
                        onClick={() => onDeleteSavings(s.id)}
                        className="p-2 text-gray-500 hover:text-red-400 hover:bg-red-500/10 rounded-lg transition-colors"
                        >
                        <Trash2 size={16} />
                        </button>
                    </div>
                </div>
            ))
          )}
       </div>
    </div>
  );
};