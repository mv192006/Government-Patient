
import React, { useState, useRef, useEffect } from 'react';
import { GoogleGenAI } from "@google/genai";
import Typewriter from './Typewriter';

interface Message {
  id: string;
  role: 'user' | 'assistant';
  content: string;
  timestamp: Date;
}

const QUICK_SUGGESTIONS = [
  "Symptoms of Dengue?",
  "Heatwave safety tips",
  "Nearby Civil Hospital?",
  "Vaccination drives in Solapur",
];

const HealthAssistant: React.FC = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [query, setQuery] = useState('');
  const [messages, setMessages] = useState<Message[]>([
    {
      id: 'welcome',
      role: 'assistant',
      content: "Namaste! I'm your Solapur Health Buddy. I can help with health tips, district alerts, and wellness advice. How are you feeling today?",
      timestamp: new Date()
    }
  ]);
  const [isLoading, setIsLoading] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  };

  useEffect(() => {
    if (isOpen) {
      scrollToBottom();
    }
  }, [messages, isOpen, isLoading]);

  const handleSend = async (text: string) => {
    const userText = text || query;
    if (!userText.trim() || isLoading) return;

    const userMessage: Message = {
      id: Math.random().toString(36).substr(2, 9),
      role: 'user',
      content: userText,
      timestamp: new Date()
    };

    setMessages(prev => [...prev, userMessage]);
    setQuery('');
    setIsLoading(true);

    try {
      const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });
      const chat = ai.chats.create({
        model: 'gemini-3-flash-preview',
        config: {
          systemInstruction: `You are a friendly, empathetic Solapur District Health Assistant. 
          Provide helpful medical advice and district-specific information for Solapur, Maharashtra.
          Keep responses concise (under 80 words). 
          Always remind users that for medical emergencies they must call 108 or visit the Solapur Civil Hospital.
          Use a warm tone, occasionally using local greetings like "Namaste".`,
        }
      });

      // Simple one-off response for now to keep implementation clean, but could be extended to full chat history
      const response = await chat.sendMessage({ message: userText });
      
      const assistantMessage: Message = {
        id: Math.random().toString(36).substr(2, 9),
        role: 'assistant',
        content: response.text || "I'm sorry, I couldn't process that right now. Please try again or visit your nearest clinic.",
        timestamp: new Date()
      };

      setMessages(prev => [...prev, assistantMessage]);
    } catch (error) {
      const errorMessage: Message = {
        id: 'error',
        role: 'assistant',
        content: "I'm having trouble connecting to my health knowledge base. Please check back shortly or visit a doctor if it's urgent.",
        timestamp: new Date()
      };
      setMessages(prev => [...prev, errorMessage]);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="fixed bottom-8 right-8 z-50 flex flex-col items-end">
      {isOpen && (
        <div className="bg-white rounded-[2.5rem] shadow-2xl border border-slate-100 w-[22rem] md:w-[26rem] h-[32rem] md:h-[38rem] overflow-hidden flex flex-col transition-all transform animate-in fade-in zoom-in-95 slide-in-from-bottom-10 duration-300 mb-6">
          {/* Header */}
          <div className="bg-slate-900 p-6 text-white flex items-center justify-between shadow-lg shrink-0">
            <div className="flex items-center space-x-4">
              <div className="relative">
                <div className="w-12 h-12 rounded-2xl bg-indigo-600 flex items-center justify-center shadow-lg shadow-indigo-500/20">
                  <i className="fas fa-hand-holding-heart text-lg"></i>
                </div>
                <div className="absolute -bottom-1 -right-1 w-4 h-4 bg-green-500 border-4 border-slate-900 rounded-full"></div>
              </div>
              <div>
                <p className="font-black text-sm tracking-tight">Health Buddy AI</p>
                <div className="flex items-center gap-2">
                  <span className="w-1.5 h-1.5 rounded-full bg-green-500 animate-pulse"></span>
                  <p className="text-[10px] text-indigo-300 uppercase tracking-widest font-bold">Online & Ready</p>
                </div>
              </div>
            </div>
            <button 
              onClick={() => setIsOpen(false)} 
              className="w-10 h-10 rounded-xl hover:bg-white/10 flex items-center justify-center transition-colors"
            >
              <i className="fas fa-times"></i>
            </button>
          </div>
          
          {/* Messages Container */}
          <div className="flex-1 overflow-y-auto bg-slate-50 p-6 space-y-6 scroll-smooth">
            {messages.map((msg, index) => (
              <div 
                key={msg.id} 
                className={`flex flex-col ${msg.role === 'user' ? 'items-end' : 'items-start'}`}
              >
                <div 
                  className={`
                    max-w-[85%] p-4 rounded-[1.5rem] text-sm font-medium leading-relaxed shadow-sm border
                    ${msg.role === 'user' 
                      ? 'bg-indigo-600 text-white rounded-tr-none border-indigo-500 shadow-indigo-100' 
                      : 'bg-white text-slate-700 rounded-tl-none border-slate-100'}
                  `}
                >
                  {msg.role === 'assistant' && index === messages.length - 1 && !isLoading ? (
                    <Typewriter text={msg.content} speed={15} />
                  ) : (
                    msg.content
                  )}
                </div>
                <span className="text-[10px] text-slate-400 font-bold mt-2 mx-2">
                  {msg.timestamp.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                </span>
              </div>
            ))}
            
            {isLoading && (
              <div className="flex flex-col items-start">
                <div className="bg-white p-4 rounded-[1.5rem] rounded-tl-none border border-slate-100 shadow-sm">
                  <div className="flex space-x-2">
                    <div className="w-2 h-2 bg-indigo-400 rounded-full animate-bounce"></div>
                    <div className="w-2 h-2 bg-indigo-400 rounded-full animate-bounce delay-150"></div>
                    <div className="w-2 h-2 bg-indigo-400 rounded-full animate-bounce delay-300"></div>
                  </div>
                </div>
              </div>
            )}
            <div ref={messagesEndRef} />
          </div>

          {/* Quick Suggestions & Input */}
          <div className="p-6 bg-white border-t border-slate-100 shrink-0">
            {messages.length < 3 && !isLoading && (
              <div className="flex flex-wrap gap-2 mb-4 animate-in fade-in slide-in-from-bottom-2 duration-500">
                {QUICK_SUGGESTIONS.map((s) => (
                  <button
                    key={s}
                    onClick={() => handleSend(s)}
                    className="text-[10px] font-black uppercase tracking-widest px-3 py-2 bg-slate-50 text-slate-500 hover:bg-indigo-50 hover:text-indigo-600 border border-slate-100 rounded-xl transition-all"
                  >
                    {s}
                  </button>
                ))}
              </div>
            )}

            <div className="relative group">
              <input
                type="text"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                onKeyPress={(e) => e.key === 'Enter' && handleSend('')}
                placeholder="Ask about your health..."
                className="w-full pl-6 pr-14 py-4 bg-slate-50 border border-slate-200 rounded-2xl focus:ring-4 focus:ring-indigo-500/10 focus:border-indigo-500 outline-none text-slate-900 font-medium transition-all"
              />
              <button 
                onClick={() => handleSend('')}
                disabled={isLoading || !query.trim()}
                className="absolute right-2 top-1/2 -translate-y-1/2 w-10 h-10 bg-indigo-600 text-white rounded-xl flex items-center justify-center hover:bg-indigo-700 disabled:opacity-50 transition-all shadow-lg shadow-indigo-200"
              >
                <i className="fas fa-paper-plane text-xs"></i>
              </button>
            </div>
            <p className="text-[9px] text-center text-slate-400 mt-4 font-black uppercase tracking-[0.2em]">Solapur Health Buddy • AI Powered</p>
          </div>
        </div>
      )}

      {/* Floating Action Button */}
      <button 
        onClick={() => setIsOpen(!isOpen)}
        className={`
          w-20 h-20 rounded-[2.2rem] shadow-2xl shadow-indigo-500/40 transition-all duration-500 flex items-center justify-center group relative overflow-hidden
          ${isOpen ? 'bg-slate-900 rotate-90 scale-90' : 'bg-indigo-600 hover:scale-105 active:scale-95'}
        `}
      >
        <div className="absolute inset-0 bg-gradient-to-br from-white/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity"></div>
        {isOpen ? (
          <i className="fas fa-times text-2xl text-white"></i>
        ) : (
          <i className="fas fa-comment-dots text-3xl text-white group-hover:rotate-6 transition-transform relative z-10"></i>
        )}
        {!isOpen && (
          <span className="absolute top-4 right-4 w-3.5 h-3.5 bg-green-400 rounded-full border-[3px] border-indigo-600 animate-pulse"></span>
        )}
      </button>
    </div>
  );
};

export default HealthAssistant;
