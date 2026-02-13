import React, { useState } from 'react';
import { Transaction, TransactionType } from '../types';
import Button from './Button';
import { X, Plus, ArrowLeft, AlignLeft, Calendar, BangladeshiTaka } from 'lucide-react';

interface AddTransactionModalProps {
  isOpen: boolean;
  onClose: () => void;
  onAddTransaction: (t: Transaction) => void;
}

export const AddTransactionModal: React.FC<AddTransactionModalProps> = ({ isOpen, onClose, onAddTransaction }) => {
  const [type, setType] = useState<TransactionType>('expense');
  const [amount, setAmount] = useState('');
  const [title, setTitle] = useState('');
  const [date, setDate] = useState(new Date().toISOString().split('T')[0]);

  if (!isOpen) return null;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!amount || !title || !date) return;

    const newTransaction: Transaction = {
      id: Date.now().toString(),
      type: type,
      amount: parseFloat(amount),
      category: title, // Storing title as category
      date
    };

    onAddTransaction(newTransaction);
    // Reset form
    setAmount('');
    setTitle('');
    setDate(new Date().toISOString().split('T')[0]);
    onClose();
  };

  const isIncome = type === 'income';
  const themeColor = isIncome ? 'text-emerald-400' : 'text-rose-400';
  const bgColor = isIncome ? 'bg-emerald-500/10 border-emerald-500/30' : 'bg-rose-500/10 border-rose-500/30';

  return (
    // Added classes to hide scrollbar: [&::-webkit-scrollbar]:hidden [-ms-overflow-style:'none'] [scrollbar-width:'none']
    <div className="fixed inset-0 z-[100] bg-slate-900 overflow-y-auto animate-fade-in-up [&::-webkit-scrollbar]:hidden [-ms-overflow-style:'none'] [scrollbar-width:'none']">
      {/* Header */}
      <div className="sticky top-0 bg-slate-900/80 backdrop-blur-md border-b border-white/10 p-4 flex items-center justify-between z-10">
        <button 
            onClick={onClose} 
            className="p-2 text-gray-400 hover:text-white hover:bg-white/10 rounded-full transition-colors flex items-center gap-2 group"
        >
            <ArrowLeft size={24} className="group-hover:-translate-x-1 transition-transform" />
            <span className="text-sm font-medium">ফিরে যান</span>
        </button>
        <h2 className="text-lg font-semibold text-white tracking-wide">লেনদেন যোগ করুন</h2>
        <div className="w-10"></div> 
      </div>
      
      {/* Main Content */}
      <div className="container mx-auto max-w-lg p-6 mt-2">
        
        {/* Type Toggle Tabs */}
        <div className="flex bg-slate-800 p-1.5 rounded-2xl mb-8 shadow-inner ring-1 ring-white/5">
            <button
            type="button"
            onClick={() => setType('income')}
            className={`flex-1 py-3 rounded-xl text-base font-semibold transition-all duration-300 ${
                type === 'income' 
                ? 'bg-gradient-to-br from-emerald-500 to-green-600 text-white shadow-lg transform scale-[1.02]' 
                : 'text-gray-400 hover:text-emerald-400'
            }`}
            >
            আয়
            </button>
            <button
            type="button"
            onClick={() => setType('expense')}
            className={`flex-1 py-3 rounded-xl text-base font-semibold transition-all duration-300 ${
                type === 'expense' 
                ? 'bg-gradient-to-br from-rose-500 to-red-600 text-white shadow-lg transform scale-[1.02]' 
                : 'text-gray-400 hover:text-rose-400'
            }`}
            >
            ব্যয়
            </button>
        </div>

        <form onSubmit={handleSubmit} className="space-y-8">
            
            {/* 1. Title Input (Moved to Top) */}
            <div className="space-y-2">
                <label className="text-gray-400 text-sm font-medium ml-1 flex items-center gap-2">
                    <AlignLeft size={16} /> বিবরণ / টাইটেল
                </label>
                <input
                    type="text"
                    value={title}
                    onChange={e => setTitle(e.target.value)}
                    placeholder="কিসের জন্য লেনদেন?"
                    className="w-full bg-slate-800/50 border border-white/10 rounded-xl px-5 py-4 text-lg text-white placeholder-gray-600 focus:outline-none focus:border-cyan-500/50 focus:ring-1 focus:ring-cyan-500/50 transition-all shadow-sm"
                    autoFocus
                />
            </div>

            {/* 2. Amount Input (Centerpiece) */}
            <div className={`rounded-3xl p-6 flex flex-col items-center justify-center transition-all duration-500 ${bgColor}`}>
                <label className="text-gray-400 text-sm font-medium mb-2">টাকার পরিমাণ</label>
                <div className="relative flex items-center justify-center w-full">
                    <span className={`text-4xl font-bold mr-2 opacity-80 ${themeColor}`}>৳</span>
                    <input
                        type="number"
                        value={amount}
                        onChange={e => setAmount(e.target.value)}
                        placeholder="0"
                        className={`w-full bg-transparent border-none text-center text-6xl font-bold placeholder-gray-600 focus:ring-0 focus:outline-none transition-colors duration-300 ${themeColor}`}
                    />
                </div>
            </div>

            {/* 3. Date Input */}
            <div className="space-y-2">
                <label className="text-gray-400 text-sm font-medium ml-1 flex items-center gap-2">
                    <Calendar size={16} /> তারিখ
                </label>
                <input 
                    type="date"
                    value={date}
                    onChange={e => setDate(e.target.value)}
                    className="w-full bg-slate-800/50 border border-white/10 rounded-xl px-5 py-4 text-lg text-white focus:outline-none focus:border-cyan-500/50 focus:ring-1 focus:ring-cyan-500/50 transition-all shadow-sm [color-scheme:dark]"
                />
            </div>

            {/* Submit Button */}
            <div className="pt-6">
                <Button 
                    type="submit" 
                    fullWidth 
                    variant={isIncome ? 'primary' : 'danger'} 
                    className={`py-4 text-lg font-bold shadow-xl transition-all duration-300 ${isIncome ? 'shadow-emerald-500/20' : 'shadow-rose-500/20'}`}
                >
                    <Plus size={24} />
                    {isIncome ? 'টাকা যুক্ত করুন' : 'খরচ যুক্ত করুন'}
                </Button>
            </div>
        </form>
      </div>
    </div>
  );
};