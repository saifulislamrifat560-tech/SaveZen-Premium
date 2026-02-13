import React, { useState, useEffect } from 'react';
import { AppState, Tab, Transaction, SavingsItem, User } from './types';
import { Auth } from './components/Auth';
import { Dashboard } from './components/Dashboard';
import { Transactions } from './components/Transactions';
import { Savings } from './components/Savings';
import { AIAdvisor } from './components/AIAdvisor';
import { Calculator } from './components/Calculator';
import { Settings } from './components/Settings';
import { AddTransactionModal } from './components/AddTransactionModal';
import { LayoutGrid, ArrowRightLeft, PiggyBank, Sparkles, Settings as SettingsIcon, Plus, X, Calculator as CalcIcon } from 'lucide-react';

const App: React.FC = () => {
  const [user, setUser] = useState<User | null>(null);
  const [activeTab, setActiveTab] = useState<Tab>(Tab.DASHBOARD);
  const [transactions, setTransactions] = useState<Transaction[]>([]);
  const [savings, setSavings] = useState<SavingsItem[]>([]);
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isAddModalOpen, setIsAddModalOpen] = useState(false);

  // Load data on mount
  useEffect(() => {
    const storedUser = localStorage.getItem('finzen_user');
    const storedTransactions = localStorage.getItem('finzen_transactions');
    const storedSavings = localStorage.getItem('finzen_savings');

    if (storedUser) setUser(JSON.parse(storedUser));
    if (storedTransactions) setTransactions(JSON.parse(storedTransactions));
    if (storedSavings) setSavings(JSON.parse(storedSavings));
  }, []);

  // Scroll to top when user logs in or changes tabs
  useEffect(() => {
    window.scrollTo(0, 0);
  }, [user, activeTab]);

  // Persist data helper
  const updateData = (newTransactions?: Transaction[], newSavings?: SavingsItem[], newUser?: User) => {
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
                <h2 className="text-2xl font-bold gradient-text">মেনু</h2>
                <button onClick={closeMenu} className="p-2 hover:bg-white/10 rounded-full transition-colors text-white">
                    <X size={24} />
                </button>
            </div>
            
            <nav className="flex flex-col gap-3">
                <MenuButton active={activeTab === Tab.DASHBOARD} onClick={() => handleNavClick(Tab.DASHBOARD)} icon={<LayoutGrid size={22} />} label="ড্যাশবোর্ড" />
                <MenuButton active={activeTab === Tab.TRANSACTIONS} onClick={() => handleNavClick(Tab.TRANSACTIONS)} icon={<ArrowRightLeft size={22} />} label="লেনদেন" />
                <MenuButton active={activeTab === Tab.SAVINGS} onClick={() => handleNavClick(Tab.SAVINGS)} icon={<PiggyBank size={22} />} label="সঞ্চয়" />
                <MenuButton active={activeTab === Tab.AI_ADVISOR} onClick={() => handleNavClick(Tab.AI_ADVISOR)} icon={<Sparkles size={22} />} label="পরামর্শ" />
                <MenuButton active={activeTab === Tab.CALCULATOR} onClick={() => handleNavClick(Tab.CALCULATOR)} icon={<CalcIcon size={22} />} label="ক্যালকুলেটর" />
                <MenuButton active={activeTab === Tab.SETTINGS} onClick={() => handleNavClick(Tab.SETTINGS)} icon={<SettingsIcon size={22} />} label="সেটিংস" />
            </nav>

            <div className="mt-auto pt-6 border-t border-white/10">
                <p className="text-xs text-center text-gray-500">SaveZen Premium v1.0</p>
            </div>
        </div>
      </div>

      {/* Main Content Area */}
      <main className="container mx-auto max-w-2xl min-h-screen p-4 pb-24">
        {/* Header */}
        <header className="flex justify-between items-center py-4 mb-2 sticky top-0 z-40 bg-[#0B1120]/80 backdrop-blur-md -mx-4 px-4">
           <h1 className="text-2xl font-bold tracking-tighter app-name gradient-text">SaveZen</h1>
           
           {/* Two-line Menu Icon */}
           <button onClick={toggleMenu} className="p-2 hover:bg-white/5 rounded-lg group transition-colors">
              <div className="flex flex-col gap-1.5 justify-center items-center w-6 h-6">
                  <span className="w-6 h-0.5 bg-white rounded-full group-hover:bg-cyan-400 transition-colors duration-300"></span>
                  <span className="w-6 h-0.5 bg-white rounded-full group-hover:bg-cyan-400 transition-colors duration-300"></span>
              </div>
           </button>
        </header>

        {renderContent()}
      </main>

      {/* Add Transaction Full Screen Interface */}
      <AddTransactionModal 
        isOpen={isAddModalOpen} 
        onClose={() => setIsAddModalOpen(false)} 
        onAddTransaction={(t) => updateData([...transactions, t])}
      />

      {/* Floating Action Button - Fixed bottom right */}
      <button 
        onClick={handleFabClick}
        className="fixed bottom-6 right-6 z-40 bg-gradient-to-r from-cyan-600 to-indigo-600 text-white p-4 rounded-full shadow-lg shadow-cyan-900/40 hover:scale-105 active:scale-95 transition-all flex items-center gap-2 pr-6 group border border-white/10"
      >
        <Plus className="group-hover:rotate-90 transition-transform duration-300" />
        <span className="font-medium whitespace-nowrap">লেনদেন যোগ করুন</span>
      </button>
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

export default App;