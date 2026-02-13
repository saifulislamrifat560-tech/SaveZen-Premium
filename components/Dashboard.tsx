import React from 'react';
import { Transaction, User, SavingsItem } from '../types';
import { Wallet, TrendingUp, TrendingDown, AlertTriangle, PiggyBank, Globe } from 'lucide-react';
import { PieChart, Pie, Cell, ResponsiveContainer, BarChart, Bar, XAxis, YAxis, Tooltip } from 'recharts';

interface DashboardProps {
  user: User;
  transactions: Transaction[];
  savings: SavingsItem[];
}

const COLORS = ['#4ade80', '#f87171', '#2dd4bf']; // Green (Income), Red (Expense), Teal (Savings)

export const Dashboard: React.FC<DashboardProps> = ({ user, transactions, savings }) => {
  const grossIncome = transactions
    .filter((t) => t.type === 'income')
    .reduce((acc, t) => acc + t.amount, 0);

  const totalExpense = transactions
    .filter((t) => t.type === 'expense')
    .reduce((acc, t) => acc + t.amount, 0);

  const totalSavings = savings.reduce((acc, s) => acc + s.amount, 0);

  // User requested: Total Income should be reduced by Total Expense
  const displayIncome = grossIncome - totalExpense;
  const balance = grossIncome - totalExpense;
  
  const isOverBudget = totalExpense > user.budgetLimit;

  // Motivational quote based on balance
  const getMotivationalQuote = () => {
    if (balance > 10000) return "আপনার আর্থিক অবস্থা দুর্দান্ত! সঞ্চয় চালিয়ে যান।";
    if (balance > 0) return "আপনি সঠিক পথে আছেন, খরচ নিয়ন্ত্রণে রাখুন।";
    return "চিন্তার কিছু নেই, নতুন পরিকল্পনা শুরু করার এখনই সময়।";
  };

  // Prepare chart data - Now includes Savings
  // 'Income' in chart also reflects the Net Income as per request
  const pieData = [
    { name: 'আয়', value: displayIncome < 0 ? 0 : displayIncome }, // Prevent negative value in Pie
    { name: 'ব্যয়', value: totalExpense },
    { name: 'সঞ্চয়', value: totalSavings },
  ];

  // Group by category for expense bar chart (Includes Savings now)
  // Removed name 'সারসংক্ষেপ' to hide text below chart
  const barData = [
    { name: '', আয়: displayIncome, ব্যয়: totalExpense, সঞ্চয়: totalSavings }
  ];

  return (
    <div className="space-y-6 pb-20">
      {/* Profile Header - Only on Home */}
      <div className="flex flex-col items-center justify-center py-6 animate-fade-in-down">
        <div className="w-32 h-32 mb-4 relative group">
            <div className="absolute inset-0 bg-gradient-to-tr from-cyan-400 to-purple-500 rounded-2xl blur opacity-40 group-hover:opacity-60 transition duration-500"></div>
            <img 
                src={user.avatar || "https://picsum.photos/400/400"} 
                alt="Profile" 
                className="w-full h-full object-cover rounded-2xl relative z-10 shadow-2xl"
            />
        </div>
        <h2 className="text-3xl font-bold text-white mb-1">স্বাগতম, <span className="text-cyan-400">{user.name}</span></h2>
        <p className="text-gray-400 text-sm font-light italic">"{getMotivationalQuote()}"</p>
      </div>

      {isOverBudget && (
        <div className="bg-red-500/10 border border-red-500/30 p-4 rounded-xl flex items-center gap-3 text-red-200 animate-pulse">
            <AlertTriangle className="text-red-500" />
            <span>সতর্কতা: আপনার মাসিক খরচের সীমা অতিক্রান্ত হয়েছে!</span>
        </div>
      )}

      {/* Stats Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {/* Balance */}
        <div className="glass-card p-6 rounded-2xl relative overflow-hidden">
            <div className="absolute right-0 top-0 p-4 opacity-10"><Wallet size={64} /></div>
            <p className="text-gray-400 text-sm">বর্তমান ব্যালেন্স</p>
            <h3 className="text-2xl lg:text-3xl font-bold mt-1 text-white">৳ {balance.toLocaleString()}</h3>
        </div>

        {/* Income (Displaying Net Income as per request) */}
        <div className="glass-card p-6 rounded-2xl relative overflow-hidden">
            <div className="absolute right-0 top-0 p-4 opacity-10 text-green-400"><TrendingUp size={64} /></div>
            <p className="text-green-400/80 text-sm">মোট আয়</p>
            <h3 className="text-2xl lg:text-3xl font-bold mt-1 text-green-400">৳ {displayIncome.toLocaleString()}</h3>
        </div>

        {/* Expense */}
        <div className="glass-card p-6 rounded-2xl relative overflow-hidden">
            <div className="absolute right-0 top-0 p-4 opacity-10 text-red-400"><TrendingDown size={64} /></div>
            <p className="text-red-400/80 text-sm">মোট ব্যয়</p>
            <h3 className="text-2xl lg:text-3xl font-bold mt-1 text-red-400">৳ {totalExpense.toLocaleString()}</h3>
        </div>

        {/* Savings (Updated Color: Teal Blue) */}
        <div className="glass-card p-6 rounded-2xl relative overflow-hidden border border-teal-500/20 bg-teal-500/5">
            <div className="absolute right-0 top-0 p-4 opacity-10 text-teal-400"><PiggyBank size={64} /></div>
            <p className="text-teal-400/80 text-sm">মোট সঞ্চয়</p>
            <h3 className="text-2xl lg:text-3xl font-bold mt-1 text-teal-400">৳ {totalSavings.toLocaleString()}</h3>
        </div>
      </div>

      {/* Charts */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div className="glass-card p-6 rounded-2xl h-80">
             <h3 className="text-lg font-semibold mb-4 text-gray-200">তুলনামূলক চিত্র (সঞ্চয় সহ)</h3>
             <ResponsiveContainer width="100%" height="100%">
                <BarChart data={barData}>
                    <XAxis dataKey="name" stroke="#94a3b8" tick={false} axisLine={false} />
                    <YAxis stroke="#94a3b8" />
                    <Tooltip 
                        cursor={{fill: 'rgba(255,255,255,0.05)'}} 
                        contentStyle={{ backgroundColor: '#0f172a', border: '1px solid rgba(255,255,255,0.1)', borderRadius: '12px', color: '#f1f5f9' }}
                        itemStyle={{ color: '#f1f5f9' }}
                    />
                    <Bar dataKey="আয়" fill="#4ade80" radius={[4, 4, 0, 0]} stroke="none" />
                    <Bar dataKey="ব্যয়" fill="#f87171" radius={[4, 4, 0, 0]} stroke="none" />
                    <Bar dataKey="সঞ্চয়" fill="#2dd4bf" radius={[4, 4, 0, 0]} stroke="none" />
                </BarChart>
            </ResponsiveContainer>
        </div>

        <div className="glass-card p-6 rounded-2xl h-80 flex flex-col items-center">
            <h3 className="text-lg font-semibold mb-4 text-gray-200">আর্থিক সারাংশ (পাই চার্ট)</h3>
            <ResponsiveContainer width="100%" height="100%">
                <PieChart>
                    <Pie
                        data={pieData}
                        cx="50%"
                        cy="50%"
                        innerRadius={60}
                        outerRadius={80}
                        paddingAngle={5}
                        dataKey="value"
                        stroke="none" // Removes the stroke (border) between slices which can look like a white line
                    >
                        {pieData.map((entry, index) => (
                            <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                        ))}
                    </Pie>
                    <Tooltip 
                        contentStyle={{ backgroundColor: '#0f172a', border: '1px solid rgba(255,255,255,0.1)', borderRadius: '12px', color: '#f1f5f9' }}
                        itemStyle={{ color: '#f1f5f9' }}
                    />
                </PieChart>
            </ResponsiveContainer>
        </div>
      </div>

      {/* Developer Footer */}
      <div className="mt-12 pt-8 border-t border-white/5 flex flex-col items-center justify-center gap-3 pb-8">
         <p className="text-gray-400 font-medium">Developed by</p>
         <a 
            href="https://rifat-hassan-premium-link-in-bio-wy.vercel.app/" 
            target="_blank" 
            rel="noopener noreferrer" 
            className="flex items-center gap-3 bg-white/5 px-6 py-3 rounded-full hover:bg-white/10 hover:shadow-lg hover:shadow-cyan-500/10 border border-white/10 transition-all group"
         >
             <span className="text-cyan-400 font-bold text-xl group-hover:text-cyan-300 tracking-wide">Saiful Islam Rifat</span>
             <div className="p-2 bg-white/5 rounded-full text-cyan-400 border border-white/10 group-hover:bg-cyan-400 group-hover:text-white transition-all shadow-lg">
                <Globe size={20} />
             </div>
         </a>
      </div>
    </div>
  );
};