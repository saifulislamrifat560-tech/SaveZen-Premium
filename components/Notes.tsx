import React, { useState } from 'react';
import { Note } from '../types';
import Button from './Button';
import { Plus, Trash2, StickyNote, AlignLeft, Calendar } from 'lucide-react';

interface NotesProps {
  notes: Note[];
  onUpdateNotes: (notes: Note[]) => void;
}

export const Notes: React.FC<NotesProps> = ({ notes, onUpdateNotes }) => {
  const [title, setTitle] = useState('');
  const [content, setContent] = useState('');
  const [isExpanded, setIsExpanded] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!title && !content) return;

    const newNote: Note = {
      id: Date.now().toString(),
      title: title || 'শিরোনামহীন নোট',
      content: content,
      date: new Date().toISOString().split('T')[0]
    };

    onUpdateNotes([newNote, ...notes]);
    setTitle('');
    setContent('');
    setIsExpanded(false);
  };

  const handleDelete = (id: string) => {
    onUpdateNotes(notes.filter(n => n.id !== id));
  };

  return (
    <div className="pb-24">
      {/* Header */}
      <div className="flex items-center gap-3 mb-6 animate-fade-in-down">
         <div className="p-3 bg-gradient-to-br from-yellow-500 to-orange-600 rounded-2xl shadow-lg shadow-orange-500/20 text-white">
            <StickyNote size={24} />
         </div>
         <div>
            <h2 className="text-2xl font-bold text-white tracking-wide">গুরুত্বপূর্ণ নোট</h2>
            <p className="text-gray-400 text-sm">প্রয়োজনীয় তথ্য লিখে রাখুন</p>
         </div>
      </div>

      {/* Input Area */}
      <div className="glass-card p-4 rounded-2xl mb-8 border border-white/10 shadow-2xl transition-all duration-300">
         <form onSubmit={handleSubmit} className="space-y-4">
            <div className="relative">
                <input
                    type="text"
                    value={title}
                    onChange={e => {
                        setTitle(e.target.value);
                        if (!isExpanded) setIsExpanded(true);
                    }}
                    placeholder="শিরোনাম (ঐচ্ছিক)"
                    className="w-full bg-slate-800/50 border border-white/5 rounded-xl px-4 py-3 text-white placeholder-gray-500 focus:outline-none focus:border-yellow-500/50 focus:ring-1 focus:ring-yellow-500/50 transition-all font-medium"
                />
            </div>
            
            <div className={`transition-all duration-300 overflow-hidden ${isExpanded || content ? 'max-h-96 opacity-100' : 'max-h-0 opacity-0'}`}>
                <textarea
                    value={content}
                    onChange={e => setContent(e.target.value)}
                    placeholder="বিস্তারিত লিখুন..."
                    rows={4}
                    className="w-full bg-slate-800/50 border border-white/5 rounded-xl px-4 py-3 text-white placeholder-gray-500 focus:outline-none focus:border-yellow-500/50 focus:ring-1 focus:ring-yellow-500/50 transition-all resize-none mb-2"
                />
                <div className="flex justify-end">
                    <Button 
                        type="submit" 
                        className="bg-gradient-to-r from-yellow-600 to-orange-600 hover:from-yellow-500 hover:to-orange-500 shadow-orange-900/20"
                    >
                        <Plus size={18} /> সংরক্ষণ করুন
                    </Button>
                </div>
            </div>
            
            {/* Show just textarea trigger if collapsed */}
            {!isExpanded && !title && !content && (
                <div 
                    onClick={() => setIsExpanded(true)}
                    className="text-gray-500 text-sm px-2 cursor-text hover:text-gray-400 transition-colors"
                >
                    নোট লিখতে এখানে ক্লিক করুন...
                </div>
            )}
         </form>
      </div>

      {/* Notes List */}
      <div className="grid gap-4">
        {notes.length === 0 ? (
          <div className="text-center py-10 opacity-50 flex flex-col items-center">
            <StickyNote size={48} className="mb-3 text-gray-600" />
            <p className="text-gray-500">কোনো নোট নেই। উপরের বক্সে কিছু লিখুন।</p>
          </div>
        ) : (
          notes.map(note => (
            <div key={note.id} className="glass-card p-5 rounded-2xl group hover:border-yellow-500/30 transition-all duration-300 animate-fade-in-up">
              <div className="flex justify-between items-start mb-2">
                 <h3 className="text-lg font-bold text-yellow-100">{note.title}</h3>
                 <button 
                    onClick={() => handleDelete(note.id)}
                    className="p-2 text-gray-500 hover:text-red-400 hover:bg-red-500/10 rounded-lg transition-colors opacity-0 group-hover:opacity-100"
                 >
                    <Trash2 size={16} />
                 </button>
              </div>
              <p className="text-gray-300 text-sm whitespace-pre-wrap leading-relaxed mb-3">{note.content}</p>
              <div className="flex items-center gap-2 text-xs text-gray-500 border-t border-white/5 pt-3">
                 <Calendar size={12} />
                 {note.date}
              </div>
            </div>
          ))
        )}
      </div>
    </div>
  );
};