import React, { useState, useEffect, useRef } from 'react';
import { Transaction, SavingsItem, User } from '../types';
import { createFinancialChat } from '../services/geminiService';
import { Chat, GenerateContentResponse } from "@google/genai";
import Button from './Button';
import { Bot, Send, Sparkles, User as UserIcon, HelpCircle } from 'lucide-react';

interface AIAdvisorProps {
  user: User;
  transactions: Transaction[];
  savings: SavingsItem[];
}

interface Message {
  id: string;
  role: 'user' | 'model';
  text: string;
}

const SUGGESTED_QUESTIONS = [
  "আমার বর্তমান আর্থিক অবস্থা কেমন?",
  "কিভাবে আয় বৃদ্ধি করা যায়?",
  "খরচ কমানোর উপায় কি?",
  "সঞ্চয় বাড়ানোর পরামর্শ দিন"
];

export const AIAdvisor: React.FC<AIAdvisorProps> = ({ user, transactions, savings }) => {
  const [chatSession, setChatSession] = useState<Chat | null>(null);
  const [messages, setMessages] = useState<Message[]>([
    {
      id: 'welcome',
      role: 'model',
      text: `আসসালামু আলাইকুম ${user.name}! আমি আপনার সেভজেন এআই অ্যাসিস্ট্যান্ট। আপনার আয়-ব্যয় বা সঞ্চয় নিয়ে যেকোনো প্রশ্ন করতে পারেন।`
    }
  ]);
  const [inputText, setInputText] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  // Initialize Chat Session with context
  useEffect(() => {
    const chat = createFinancialChat(user, transactions, savings);
    if (chat) {
      setChatSession(chat);
    }
  }, [user, transactions, savings]);

  // Auto-scroll to bottom
  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages]);

  const cleanText = (text: string) => {
    return text
      .replace(/\*\*/g, '')
      .replace(/\*/g, '•')
      .replace(/##/g, '')
      .replace(/#/g, '');
  };

  const handleSendMessage = async (text: string) => {
    if (!text.trim() || !chatSession) return;

    const userMsg: Message = {
      id: Date.now().toString(),
      role: 'user',
      text: text
    };

    setMessages(prev => [...prev, userMsg]);
    setInputText('');
    setIsLoading(true);

    try {
      const response: GenerateContentResponse = await chatSession.sendMessage({ message: userMsg.text });
      const aiText = response.text || "দুঃখিত, আমি এখন উত্তর দিতে পারছি না।";

      const aiMsg: Message = {
        id: (Date.now() + 1).toString(),
        role: 'model',
        text: cleanText(aiText)
      };
      setMessages(prev => [...prev, aiMsg]);
    } catch (error) {
      console.error("Chat Error", error);
      const errorMsg: Message = {
        id: (Date.now() + 1).toString(),
        role: 'model',
        text: "দুঃখিত, কোনো একটি সমস্যা হয়েছে। দয়া করে আবার চেষ্টা করুন।"
      };
      setMessages(prev => [...prev, errorMsg]);
    } finally {
      setIsLoading(false);
    }
  };

  const onSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    handleSendMessage(inputText);
  };

  return (
    // Increased height to almost full screen (minus header padding)
    <div className="flex flex-col h-[calc(100vh-100px)] pb-2 md:pb-0">
       {/* Header */}
       <div className="flex items-center gap-3 mb-4 flex-shrink-0">
         <div className="p-3 bg-gradient-to-br from-purple-500 to-indigo-600 rounded-2xl shadow-lg shadow-purple-500/20 text-white animate-pulse">
            <Sparkles size={24} />
         </div>
         <div>
            <h2 className="text-2xl font-bold text-white">সেভজেন এআই চ্যাট</h2>
            <p className="text-gray-400 text-sm">আয়-ব্যয় ও সঞ্চয় বিষয়ক পরামর্শদাতা</p>
         </div>
       </div>

       {/* Chat Area */}
       <div className="flex-1 glass-card rounded-2xl overflow-hidden flex flex-col relative border border-white/10 shadow-2xl">
         
         {/* Messages List */}
         <div className="flex-1 overflow-y-auto p-4 space-y-6">
            {messages.map((msg) => (
              <div 
                key={msg.id} 
                className={`flex w-full ${msg.role === 'user' ? 'justify-end' : 'justify-start'}`}
              >
                <div className={`flex max-w-[90%] md:max-w-[80%] gap-3 ${msg.role === 'user' ? 'flex-row-reverse' : 'flex-row'}`}>
                  
                  {/* Avatar */}
                  <div className={`w-9 h-9 rounded-full flex items-center justify-center flex-shrink-0 mt-1 shadow-lg ${
                    msg.role === 'user' ? 'bg-cyan-500/20 text-cyan-400 border border-cyan-500/30' : 'bg-purple-500/20 text-purple-400 border border-purple-500/30'
                  }`}>
                    {msg.role === 'user' ? <UserIcon size={18} /> : <Bot size={18} />}
                  </div>

                  {/* Bubble */}
                  <div className={`p-4 rounded-2xl text-base leading-relaxed whitespace-pre-wrap shadow-md ${
                    msg.role === 'user' 
                      ? 'bg-gradient-to-br from-cyan-600 to-blue-600 text-white rounded-tr-none shadow-cyan-500/10' 
                      : 'bg-slate-800/90 border border-white/10 text-gray-200 rounded-tl-none'
                  }`}>
                    {msg.text}
                  </div>
                </div>
              </div>
            ))}
            
            {/* Loading Indicator */}
            {isLoading && (
              <div className="flex justify-start w-full animate-fade-in-up">
                 <div className="flex gap-2 max-w-[75%]">
                    <div className="w-9 h-9 rounded-full bg-purple-500/20 text-purple-400 flex items-center justify-center flex-shrink-0">
                      <Bot size={18} />
                    </div>
                    <div className="bg-slate-800/80 border border-white/10 px-4 py-3 rounded-2xl rounded-tl-none flex items-center gap-1.5">
                      <span className="w-2 h-2 bg-purple-400 rounded-full animate-bounce" style={{ animationDelay: '0ms' }}></span>
                      <span className="w-2 h-2 bg-purple-400 rounded-full animate-bounce" style={{ animationDelay: '150ms' }}></span>
                      <span className="w-2 h-2 bg-purple-400 rounded-full animate-bounce" style={{ animationDelay: '300ms' }}></span>
                    </div>
                 </div>
              </div>
            )}
            <div ref={messagesEndRef} />
         </div>

         {/* Suggested Questions & Input Area */}
         <div className="bg-slate-900/60 backdrop-blur-xl border-t border-white/10">
            
            {/* Suggested Chips */}
            {!isLoading && (
              <div className="px-4 pt-3 flex gap-2 overflow-x-auto pb-2 scrollbar-none">
                 {SUGGESTED_QUESTIONS.map((q, idx) => (
                    <button 
                      key={idx}
                      onClick={() => handleSendMessage(q)}
                      className="whitespace-nowrap bg-white/5 hover:bg-cyan-500/20 hover:text-cyan-300 hover:border-cyan-500/30 border border-white/10 px-3 py-1.5 rounded-full text-xs text-gray-300 transition-all flex items-center gap-1.5"
                    >
                      <HelpCircle size={12} />
                      {q}
                    </button>
                 ))}
              </div>
            )}

            <form onSubmit={onSubmit} className="p-3 flex gap-2 items-end">
              <input
                type="text"
                value={inputText}
                onChange={(e) => setInputText(e.target.value)}
                placeholder="আপনার প্রশ্ন লিখুন..."
                className="flex-1 bg-slate-800 border border-white/10 rounded-xl px-4 py-3.5 text-white placeholder-gray-500 focus:outline-none focus:ring-1 focus:ring-cyan-500/50 transition-all resize-none overflow-hidden"
              />
              <Button 
                type="submit" 
                disabled={isLoading || !inputText.trim()}
                className={`!px-4 !py-3.5 rounded-xl transition-all ${
                  isLoading || !inputText.trim() 
                  ? 'opacity-50 cursor-not-allowed grayscale' 
                  : 'shadow-lg shadow-cyan-500/20'
                }`}
              >
                <Send size={20} className={isLoading ? 'opacity-0' : ''} />
                {isLoading && <div className="absolute inset-0 flex items-center justify-center"><div className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin"></div></div>}
              </Button>
            </form>
         </div>

       </div>
    </div>
  );
};