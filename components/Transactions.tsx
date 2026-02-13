import React, { useState } from 'react';
import { Transaction, TransactionType } from '../types';
import { Trash2, ArrowUpCircle, ArrowDownCircle, TrendingUp, TrendingDown } from 'lucide-react';

interface TransactionsProps {
  transactions: Transaction[];
  onDeleteTransaction: (id: string) => void;
}

export const Transactions: React.FC<TransactionsProps> = ({ transactions, onDeleteTransaction }) => {
  const [activeTab, setActiveTab] = useState<TransactionType>('expense');

  // Calculate Totals
  const grossIncome = transactions
    .filter(t => t.type === 'income')
    .reduce((sum, t) => sum + t.amount, 0);

  const totalExpense = transactions
    .filter(t => t.type === 'expense')
    .reduce((sum, t) => sum + t.amount, 0);
    
  const displayIncome = grossIncome - totalExpense;

  // Filter List
  const filteredTransactions = transactions
    .filter(t => t.type === activeTab)
    .sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime());

  return (
    <div className="pb-24">
      <h2 className="text-2xl font-bold mb-6">লেনদেন ইতিহাস</h2>

      {/* Totals Summary */}
      <div className="grid grid-cols-2 gap-4 mb-6">
        <div className="glass-card p-4 rounded-xl flex flex-col items-center justify-center text-center">
            <div className="p-2 bg-green-500/20 rounded-full text-green-400 mb-2">
                <TrendingUp size={24} />
            </div>
            <p className="text-gray-400 text-xs">মোট আয়</p>
            <h3 className="text-xl font-bold text-green-400">৳ {displayIncome.toLocaleString()}</h3>
        </div>
        <div className="glass-card p-4 rounded-xl flex flex-col items-center justify-center text-center">
            <div className="p-2 bg-red-500/20 rounded-full text-red-400 mb-2">
                <TrendingDown size={24} />
            </div>
            <p className="text-gray-400 text-xs">মোট ব্যয়</p>
            <h3 className="text-xl font-bold text-red-400">৳ {totalExpense.toLocaleString()}</h3>
        </div>
      </div>

      {/* Tabs */}
      <div className="flex bg-slate-800/50 p-1 rounded-xl mb-6">
        <button
          onClick={() => setActiveTab('income')}
          className={`flex-1 py-2 rounded-lg text-sm font-medium transition-all ${
            activeTab === 'income' 
              ? 'bg-gradient-to-r from-green-500 to-emerald-600 text-white shadow-lg' 
              : 'text-gray-400 hover:text-white'
          }`}
        >
          আয়
        </button>
        <button
          onClick={() => setActiveTab('expense')}
          className={`flex-1 py-2 rounded-lg text-sm font-medium transition-all ${
            activeTab === 'expense' 
              ? 'bg-gradient-to-r from-red-500 to-rose-600 text-white shadow-lg' 
              : 'text-gray-400 hover:text-white'
          }`}
        >
          ব্যয়
        </button>
      </div>

      {/* History List */}
      <div className="space-y-4">
        <h3 className="text-xl font-semibold mb-2">
            {activeTab === 'income' ? 'আয়ের তালিকা' : 'ব্যয়ের তালিকা'}
        </h3>
        {filteredTransactions.length === 0 ? (
          <p className="text-center text-gray-500 py-8">কোনো লেনদেন পাওয়া যায়নি</p>
        ) : (
          filteredTransactions.map(t => (
            <div key={t.id} className="glass-card p-4 rounded-xl flex items-center justify-between group hover:bg-white/5 transition-colors">
              <div className="flex items-center gap-4">
                <div className={`p-3 rounded-full ${t.type === 'income' ? 'bg-green-500/20 text-green-400' : 'bg-red-500/20 text-red-400'}`}>
                    {t.type === 'income' ? <ArrowUpCircle size={20} /> : <ArrowDownCircle size={20} />}
                </div>
                <div>
                  <p className="font-medium text-white">{t.category}</p>
                  <p className="text-xs text-gray-400">{t.date}</p>
                </div>
              </div>
              <div className="flex items-center gap-4">
                <span className={`font-bold ${t.type === 'income' ? 'text-green-400' : 'text-red-400'}`}>
                  {t.type === 'income' ? '+' : '-'} ৳{t.amount}
                </span>
                <button 
                  onClick={() => onDeleteTransaction(t.id)}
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