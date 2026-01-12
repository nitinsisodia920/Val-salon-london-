
import React, { useState } from 'react';
import { Sparkles, Send, X, MessageCircle, Heart } from 'lucide-react';
import { getBeautyConsultation } from '../services/geminiService';

const AIConsultant: React.FC = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [input, setInput] = useState('');
  const [messages, setMessages] = useState<{ role: 'user' | 'ai'; text: string }[]>([
    { role: 'ai', text: 'Hi sweetie! I am your Val Salon fairy. ✨ How can I help you sparkle today? Ask me about hair, nails, or skin love!' }
  ]);
  const [loading, setLoading] = useState(false);

  const handleSend = async () => {
    if (!input.trim() || loading) return;
    
    const userMsg = input;
    setInput('');
    setMessages(prev => [...prev, { role: 'user', text: userMsg }]);
    setLoading(true);

    const aiResponse = await getBeautyConsultation(userMsg);
    setMessages(prev => [...prev, { role: 'ai', text: aiResponse || 'Oops! My magic wand slipped. Try asking again?' }]);
    setLoading(false);
  };

  return (
    <div className="fixed bottom-24 right-6 z-[60]">
      {isOpen ? (
        <div className="bg-white w-80 md:w-96 rounded-[2.5rem] shadow-2xl flex flex-col overflow-hidden border-4 border-[#FFF0F5] animate-in zoom-in-95 duration-200">
          <div className="bg-[#FF94B4] text-white p-6 flex justify-between items-center">
            <div className="flex items-center gap-2">
              <Sparkles className="text-white" size={20} />
              <span className="font-serif font-bold text-lg">Salon Fairy</span>
            </div>
            <button onClick={() => setIsOpen(false)} className="bg-white/20 p-1 rounded-full hover:bg-white/40"><X size={16} /></button>
          </div>
          
          <div className="h-80 overflow-y-auto p-6 space-y-4 bg-[#FFF9FB]">
            {messages.map((m, i) => (
              <div key={i} className={`flex ${m.role === 'user' ? 'justify-end' : 'justify-start'}`}>
                <div className={`max-w-[85%] p-4 rounded-[1.5rem] text-sm leading-relaxed shadow-sm ${
                  m.role === 'user' ? 'bg-[#3D2B2B] text-white' : 'bg-white text-[#3D2B2B] border border-[#FFF0F5]'
                }`}>
                  {m.text}
                </div>
              </div>
            ))}
            {loading && <div className="text-[10px] text-[#FF94B4] font-bold uppercase tracking-widest px-4 animate-pulse">Sprinkling Magic...</div>}
          </div>

          <div className="p-4 bg-white border-t border-[#FFF0F5] flex gap-2">
            <input 
              value={input}
              onChange={(e) => setInput(e.target.value)}
              onKeyDown={(e) => e.key === 'Enter' && handleSend()}
              placeholder="Ask anything cute..."
              className="flex-1 text-sm bg-[#FFF9FB] border-none rounded-2xl px-5 py-3 focus:outline-none focus:ring-2 focus:ring-[#FF94B4]"
            />
            <button 
              onClick={handleSend}
              className="bg-[#FF94B4] text-white p-3 rounded-2xl hover:bg-[#3D2B2B] transition-colors shadow-lg"
            >
              <Send size={18} />
            </button>
          </div>
        </div>
      ) : (
        <button 
          onClick={() => setIsOpen(true)}
          className="bg-[#3D2B2B] text-white p-5 rounded-full shadow-[0_10px_30px_rgba(61,43,43,0.3)] hover:scale-110 hover:bg-[#FF94B4] transition-all flex items-center gap-2 group"
        >
          <MessageCircle className="group-hover:rotate-12 transition-transform" />
          <span className="hidden md:inline font-bold text-sm tracking-widest uppercase">Expert Advice</span>
        </button>
      )}
    </div>
  );
};

export default AIConsultant;
