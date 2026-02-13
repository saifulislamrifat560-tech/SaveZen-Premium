import React, { useState, useEffect } from 'react';
import { AppState, Tab, Transaction, SavingsItem, User, Note } from './types';
import { Auth } from './components/Auth';
import { Dashboard } from './components/Dashboard';
import { Transactions } from './components/Transactions';
import { Savings } from './components/Savings';
import { AIAdvisor } from './components/AIAdvisor';
import { Calculator } from './components/Calculator';
import { Settings } from './components/Settings';
import { Notes } from './components/Notes';
import { AddTransactionModal } from './components/AddTransactionModal';
import { LayoutGrid, ArrowRightLeft, PiggyBank, Sparkles, Settings as SettingsIcon, Plus, X, Calculator as CalcIcon, NotebookPen, Globe } from 'lucide-react';

export const App: React.FC = () => {
  const [user, setUser] = useState<User | null>(null);
  const [activeTab, setActiveTab] = useState<Tab>(Tab.DASHBOARD);
  const [transactions, setTransactions] = useState<Transaction[]>([]);
  const [savings, setSavings] = useState<SavingsItem[]>([]);
  const [notes, setNotes] = useState<Note[]>([]);
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isAddModalOpen, setIsAddModalOpen] = useState(false);

  // Load data on mount
  useEffect(() => {
    const storedUser = localStorage.getItem('finzen_user');
    const storedTransactions = localStorage.getItem('finzen_transactions');
    const storedSavings = localStorage.getItem('finzen_savings');
    const storedNotes = localStorage.getItem('finzen_notes');

    if (storedUser) setUser(JSON.parse(storedUser));
    if (storedTransactions) setTransactions(JSON.parse(storedTransactions));
    if (storedSavings) setSavings(JSON.parse(storedSavings));
    if (storedNotes) setNotes(JSON.parse(storedNotes));
  }, []);

  // Scroll to top when user logs in or changes tabs
  useEffect(() => {
    window.scrollTo(0, 0);
  }, [user, activeTab]);

  // Persist data helper
  const updateData = (newTransactions?: Transaction[], newSavings?: SavingsItem[], newUser?: User, newNotes?: Note[]) => {
    if (newTransactions) {
      setTransactions(newTransactions);
      localStorage.setItem('finzen_transactions', JSON.stringify(newTransactions));
    }
    if (newSavings) {
      setSavings(newSavings);
      localStorage.setItem('finzen_savings', JSON.stringify(newSavings));
    }
    if (newUser) {
      setUser(newUser);
      localStorage.setItem('finzen_user', JSON.stringify(newUser));
    }
    if (newNotes) {
      setNotes(newNotes);
      localStorage.setItem('finzen_notes', JSON.stringify(newNotes));
    }
  };

  const handleLogout = () => {
    setUser(null);
    setActiveTab(Tab.DASHBOARD);
    setIsMenuOpen(false);
  };

  // FAB Handler - Opens Modal
  const handleFabClick = () => {
    setIsAddModalOpen(true);
  };

  const toggleMenu = () => setIsMenuOpen(!isMenuOpen);
  const closeMenu = () => setIsMenuOpen(false);

  const handleNavClick = (tab: Tab) => {
    setActiveTab(tab);
    closeMenu();
  };

  if (!user) {
    return <Auth onLogin={setUser} />;
  }

  const renderContent = () => {
    switch (activeTab) {
      case Tab.DASHBOARD:
        return <Dashboard user={user} transactions={transactions} savings={savings} />;
      case Tab.NOTES:
        return <Notes notes={notes} onUpdateNotes={(n) => updateData(undefined, undefined, undefined, n)} />;
      case Tab.TRANSACTIONS:
        return (
          <Transactions 
            transactions={transactions} 
            onDeleteTransaction={(id) => updateData(transactions.filter(t => t.id !== id))}
          />
        );
      case Tab.SAVINGS:
        return (
          <Savings 
            savings={savings} 
            onAddSavings={(s) => updateData(undefined, [...savings, s])}
            onDeleteSavings={(id) => updateData(undefined, savings.filter(s => s.id !== id))}
          />
        );
      case Tab.AI_ADVISOR:
        return <AIAdvisor user={user} transactions={transactions} savings={savings} />;
      case Tab.CALCULATOR:
        return <Calculator />;
      case Tab.SETTINGS:
        return <Settings user={user} onUpdateUser={(u) => updateData(undefined, undefined, u)} onLogout={handleLogout} />;
      default:
        return <Dashboard user={user} transactions={transactions} savings={savings} />;
    }
  };

  return (
    <div className="min-h-screen bg-[#0B1120] text-slate-100 font-sans selection:bg-cyan-500/30">
      {/* Background Ambience */}
      <div className="fixed top-0 left-0 w-full h-full overflow-hidden -z-10 pointer-events-none">
         <div className="absolute top-[-10%] left-[-20%] w-[600px] h-[600px] bg-purple-900/20 rounded-full blur-[100px]"></div>
         <div className="absolute bottom-[-10%] right-[-20%] w-[500px] h-[500px] bg-cyan-900/20 rounded-full blur-[100px]"></div>
      </div>

      {/* Sidebar Overlay */}
      <div 
        className={`fixed inset-0 bg-black/60 backdrop-blur-sm z-[60] transition-opacity duration-300 ${isMenuOpen ? 'opacity-100' : 'opacity-0 pointer-events-none'}`}
        onClick={closeMenu}
      />
      
      {/* Sidebar Drawer */}
      <div className={`fixed top-0 right-0 h-full w-72 glass border-l border-white/10 z-[70] transform transition-transform duration-300 ${isMenuOpen ? 'translate-x-0' : 'translate-x-full'} shadow-2xl`}>
        {/* Changed background color to match website theme (#0B1120) */}
        <div className="p-6 flex flex-col h-full bg-[#0B1120]/95 backdrop-blur-xl">
            <div className="flex justify-between items-center mb-10">
                {/* Fixed blurred text: Removed gradient-text, used solid white with slight text shadow */}
                <h2 className="text-2xl font-bold text-white tracking-wider drop-shadow-md">মেনু</h2>
                <button onClick={closeMenu} className="p-2 hover:bg-white/10 rounded-full transition-colors text-white">
                    <X size={24} />
                </button>
            </div>
            
            <nav className="flex flex-col gap-3">
                <MenuButton active={activeTab === Tab.DASHBOARD} onClick={() => handleNavClick(Tab.DASHBOARD)} icon={<LayoutGrid size={22} />} label="ড্যাশবোর্ড" />
                <MenuButton active={activeTab === Tab.NOTES} onClick={() => handleNavClick(Tab.NOTES)} icon={<NotebookPen size={22} />} label="নোট" />
                <MenuButton active={activeTab === Tab.TRANSACTIONS} onClick={() => handleNavClick(Tab.TRANSACTIONS)} icon={<ArrowRightLeft size={22} />} label="লেনদেন" />
                <MenuButton active={activeTab === Tab.SAVINGS} onClick={() => handleNavClick(Tab.SAVINGS)} icon={<PiggyBank size={22} />} label="সঞ্চয়" />
                <MenuButton active={activeTab === Tab.AI_ADVISOR} onClick={() => handleNavClick(Tab.AI_ADVISOR)} icon={<Sparkles size={22} />} label="পরামর্শ" />
                <MenuButton active={activeTab === Tab.CALCULATOR} onClick={() => handleNavClick(Tab.CALCULATOR)} icon={<CalcIcon size={22} />} label="ক্যালকুলেটর" />
                <MenuButton active={activeTab === Tab.SETTINGS} onClick={() => handleNavClick(Tab.SETTINGS)} icon={<SettingsIcon size={22} />} label="সেটিংস" />
            </nav>

            <div className="mt-auto pt-6 border-t border-white/10 text-center">
                <p className="text-xs text-gray-500 mb-2">SaveZen Premium v1.0</p>
                <a 
                  href="https://rifat-hassan-premium-link-in-bio-wy.vercel.app/" 
                  target="_blank" 
                  rel="noopener noreferrer" 
                  className="inline-flex items-center gap-2 text-[10px] text-gray-600 hover:text-cyan-400 transition-colors group"
                >
                   <span className="group-hover:underline">Dev: Saiful Islam Rifat</span>
                   <div className="p-1 bg-white/5 rounded-full text-cyan-400 border border-white/10 group-hover:bg-cyan-400 group-hover:text-white transition-all">
                     <Globe size={12} />
                   </div>
                </a>
            </div>
        </div>
      </div>

      {/* Main Content Area */}
      <main className="container mx-auto max-w-2xl min-h-screen p-4 pb-24">
        {/* Header */}
        <header className="flex justify-between items-center py-4 mb-2 sticky top-0 z-40 bg-[#0B1120]/80 backdrop-blur-md -mx-4 px-4">
           
           <div className="flex items-center gap-2">
              <svg width="32" height="32" viewBox="0 0 100 100" fill="none" xmlns="http://www.w3.org/2000/svg">
                <defs>
                  <linearGradient id="logoGradientSmall" x1="0%" y1="0%" x2="100%" y2="100%">
                    <stop offset="0%" stopColor="#22d3ee" />
                    <stop offset="100%" stopColor="#818cf8" />
                  </linearGradient>
                </defs>
                 {/* Small Wallet Icon */}
                <rect x="25" y="20" width="50" height="35" rx="4" transform="rotate(-5 50 50)" fill="none" stroke="url(#logoGradientSmall)" strokeWidth="6" />
                <path d="M15 45 C15 38, 85 38, 85 45 V80 C85 88, 15 88, 15 80 Z" fill="none" stroke="url(#logoGradientSmall)" strokeWidth="8" />
                <circle cx="50" cy="62" r="6" fill="#0B1120" stroke="url(#logoGradientSmall)" strokeWidth="4" />
              </svg>
              <h1 className="text-2xl font-bold tracking-tighter app-name gradient-text">SaveZen</h1>
           </div>
           
           {/* Professional Staggered Menu Icon - No Background */}
           <button 
             onClick={toggleMenu} 
             className="group p-2 focus:outline-none"
           >
              <div className="flex flex-col items-end gap-1.5 w-8">
                  <span className="w-full h-0.5 bg-slate-200 rounded-full group-hover:bg-cyan-400 transition-colors duration-300 shadow-sm"></span>
                  <span className="w-2/3 h-0.5 bg-slate-300 rounded-full group-hover:w-full group-hover:bg-cyan-400 transition-all duration-300 shadow-sm"></span>
              </div>
           </button>
        </header>

        {renderContent()}
      </main>

      {/* Add Transaction Full Screen Interface - Only show if NOT in Notes/Calculator/Advisor/Settings tab ideally, but allowing global access is fine */}
      {/* Conditionally render FAB based on active tab if desired, keeping global for now */}
      <AddTransactionModal 
        isOpen={isAddModalOpen} 
        onClose={() => setIsAddModalOpen(false)} 
        onAddTransaction={(t) => updateData([...transactions, t])}
      />

      {/* Floating Action Button - Fixed bottom right */}
      {/* Hide FAB on Calculator and Notes to prevent clutter */}
      {activeTab !== Tab.CALCULATOR && activeTab !== Tab.NOTES && (
        <button 
            onClick={handleFabClick}
            className="fixed bottom-6 right-6 z-40 bg-gradient-to-r from-cyan-600 to-indigo-600 text-white p-4 rounded-full shadow-lg shadow-cyan-900/40 hover:scale-105 active:scale-95 transition-all flex items-center gap-2 pr-6 group border border-white/10"
        >
            <Plus className="group-hover:rotate-90 transition-transform duration-300" />
            <span className="font-medium whitespace-nowrap">লেনদেন যোগ করুন</span>
        </button>
      )}
    </div>
  );
};

interface MenuButtonProps {
  active: boolean;
  onClick: () => void;
  icon: React.ReactNode;
  label: string;
}

const MenuButton: React.FC<MenuButtonProps> = ({ active, onClick, icon, label }) => (
  <button 
    onClick={onClick}
    className={`flex items-center gap-4 px-4 py-3 w-full rounded-xl transition-all duration-300 group ${active ? 'bg-cyan-500/10 text-cyan-400 border border-cyan-500/20' : 'text-gray-400 hover:bg-white/5 hover:text-white'}`}
  >
    <div className={`${active ? 'text-cyan-400' : 'text-gray-400 group-hover:text-white'}`}>
      {icon}
    </div>
    <span className="font-medium">{label}</span>
  </button>
);
