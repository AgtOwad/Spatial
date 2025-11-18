
import React, { useState, useEffect, useRef } from 'react';
import { Send, Mic, Plus, Maximize2, Minimize2, FileText, Image as ImageIcon, Paperclip } from 'lucide-react';
import { Message } from '../types';
import { createChatSession, sendMessageToGemini } from '../services/geminiService';
import { ChatSession } from '@google/genai';
import { motion, AnimatePresence } from 'framer-motion';
import { IconButton } from './ui/IconButton';

const INITIAL_MESSAGES: Message[] = [
  {
    id: '1',
    sender: 'other',
    senderName: 'Sarah Chen',
    avatar: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=100&auto=format&fit=crop&q=60',
    text: "That's a common question. Let's start simple — are you using a one-point or a two-point perspective?",
    timestamp: '07:32 AM'
  },
  {
    id: '2',
    sender: 'user',
    text: "I tried one-point. I placed the vanishing point in the center, but the walls still look flat.",
    timestamp: '07:34 AM',
    avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=100&auto=format&fit=crop&q=60'
  }
];

export const ChatWidget: React.FC = () => {
  const [messages, setMessages] = useState<Message[]>(INITIAL_MESSAGES);
  const [inputText, setInputText] = useState('');
  const [isTyping, setIsTyping] = useState(false);
  const [isMaximized, setIsMaximized] = useState(false);
  const chatSessionRef = useRef<ChatSession | null>(null);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const initChat = async () => {
      try {
        chatSessionRef.current = await createChatSession();
      } catch (e) {
        console.error("Failed to init chat", e);
      }
    };
    initChat();
  }, []);

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages, isTyping]);

  const handleSendMessage = async () => {
    if (!inputText.trim()) return;

    const userMsg: Message = {
      id: Date.now().toString(),
      sender: 'user',
      text: inputText,
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
      avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=100&auto=format&fit=crop&q=60'
    };

    setMessages(prev => [...prev, userMsg]);
    setInputText('');
    setIsTyping(true);

    if (chatSessionRef.current) {
      const responseText = await sendMessageToGemini(chatSessionRef.current, inputText);
      
      const aiMsg: Message = {
        id: (Date.now() + 1).toString(),
        sender: 'ai',
        senderName: 'Course AI',
        avatar: 'https://ui-avatars.com/api/?name=AI&background=000&color=fff', 
        text: responseText,
        timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
      };
      setMessages(prev => [...prev, aiMsg]);
    }
    setIsTyping(false);
  };

  const showToast = (msg: string) => {
    // Simple alert for now, or console log
    console.log("Action:", msg);
  };

  return (
    <motion.div 
      layout
      className={`bg-white rounded-[3rem] p-8 flex flex-col h-full relative shadow-sm border border-white/50 transition-all duration-500 z-40
        ${isMaximized ? 'fixed inset-4 z-50 shadow-2xl' : ''}
      `}
    >
      {/* Header */}
      <div className="flex justify-between items-start mb-6">
        <div>
          <h3 className="text-2xl font-medium text-gray-900">Course Chat</h3>
          <p className="text-gray-500 text-sm mt-1 font-medium flex items-center gap-2">
            <span className="w-2 h-2 bg-green-500 rounded-full animate-pulse"></span>
            24 members, 2 online
          </p>
        </div>
        <IconButton 
            icon={isMaximized ? Minimize2 : Maximize2} 
            size="md" 
            onClick={() => setIsMaximized(!isMaximized)}
        />
      </div>

      {/* Messages Area */}
      <div className="flex-1 overflow-y-auto mb-6 space-y-6 scrollbar-hide pr-1">
        <AnimatePresence>
          {messages.map((msg) => {
            const isUser = msg.sender === 'user';
            return (
              <motion.div 
                key={msg.id} 
                initial={{ opacity: 0, y: 20, scale: 0.95 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                className={`flex gap-4 ${isUser ? 'flex-row-reverse' : ''}`}
              >
                {msg.avatar && (
                  <img src={msg.avatar} alt="avatar" className="w-10 h-10 rounded-full object-cover flex-shrink-0 mt-1 shadow-sm" />
                )}
                <div className={`flex flex-col max-w-[85%] ${isUser ? 'items-end' : 'items-start'}`}>
                  {!isUser && msg.senderName && <span className="text-xs text-gray-400 mb-1 ml-1 font-medium">{msg.senderName}</span>}
                  <div 
                    className={`py-4 px-6 rounded-3xl text-[15px] leading-relaxed shadow-sm relative transition-colors
                      ${isUser 
                        ? 'bg-[#e8e8ea] text-gray-800 rounded-tr-sm hover:bg-[#e0e0e2]' 
                        : 'bg-white border border-gray-100 text-gray-600 rounded-tl-sm hover:bg-gray-50'
                      }`}
                  >
                    {msg.text}
                    {/* Reaction bubble for non-user messages */}
                    {!isUser && msg.sender === 'other' && (
                      <motion.div 
                        initial={{ scale: 0 }}
                        animate={{ scale: 1 }}
                        transition={{ delay: 0.5, type: "spring" }}
                        className="absolute -bottom-3 right-4 bg-white p-1 rounded-full shadow-sm border border-gray-100 flex items-center"
                      >
                          <span className="w-4 h-4 rounded-full bg-yellow-400 flex items-center justify-center text-[8px]">👍</span>
                          <img src="https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=100&auto=format&fit=crop&q=60" className="w-4 h-4 rounded-full border border-white -ml-1" alt="" />
                      </motion.div>
                    )}
                  </div>
                  <div className="flex items-center gap-2 mt-2 px-1">
                    <span className="text-[11px] text-gray-400 font-medium flex items-center gap-1">
                      {msg.timestamp} 
                      {isUser && <span className="text-gray-400">✓✓</span>}
                    </span>
                  </div>
                </div>
              </motion.div>
            );
          })}
        </AnimatePresence>
        
        {isTyping && (
          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="flex gap-4">
             <div className="w-10 h-10 rounded-full bg-gray-100 animate-pulse"></div>
             <div className="flex items-center gap-1 bg-white border border-gray-100 p-5 rounded-3xl rounded-tl-sm">
                <div className="w-2 h-2 bg-gray-400 rounded-full animate-bounce"></div>
                <div className="w-2 h-2 bg-gray-400 rounded-full animate-bounce delay-75"></div>
                <div className="w-2 h-2 bg-gray-400 rounded-full animate-bounce delay-150"></div>
             </div>
          </motion.div>
        )}
        <div ref={messagesEndRef} />
      </div>

      {/* Input Area */}
      <div className="mt-auto">
        {/* Text Input */}
        <div className="relative mb-4">
          <input 
            type="text" 
            value={inputText}
            onChange={(e) => setInputText(e.target.value)}
            onKeyDown={(e) => e.key === 'Enter' && handleSendMessage()}
            placeholder="Type message..."
            className="w-full bg-white border border-gray-200 rounded-[2rem] py-5 px-8 pr-16 focus:outline-none focus:border-gray-300 focus:ring-0 text-sm text-gray-800 shadow-sm transition"
          />
          <motion.button 
            whileHover={{ scale: 1.1, rotate: -45 }}
            whileTap={{ scale: 0.9 }}
            onClick={handleSendMessage}
            className="absolute right-2 top-2 w-12 h-12 bg-black text-white rounded-full flex items-center justify-center shadow-md transform -rotate-45"
          >
            <Send size={18} className="ml-1 mt-0.5" />
          </motion.button>
        </div>

        {/* Action Buttons */}
        <div className="flex gap-3 overflow-x-auto scrollbar-hide">
           <button onClick={() => showToast("File Picker")} className="flex-1 min-w-[100px] h-14 rounded-[2rem] border border-gray-200 flex items-center justify-center gap-2 text-gray-600 hover:bg-gray-50 text-sm font-medium transition hover:border-gray-300">
             <FileText size={18} /> Files
           </button>
           <button onClick={() => showToast("Image Picker")} className="flex-1 min-w-[100px] h-14 rounded-[2rem] border border-gray-200 flex items-center justify-center gap-2 text-gray-600 hover:bg-gray-50 text-sm font-medium transition hover:border-gray-300">
             <ImageIcon size={18} /> Images
           </button>
           <button onClick={() => showToast("Audio Recorder")} className="flex-1 min-w-[100px] h-14 rounded-[2rem] border border-gray-200 flex items-center justify-center gap-2 text-gray-600 hover:bg-gray-50 text-sm font-medium transition hover:border-gray-300">
             <Mic size={18} /> Audio
           </button>
           <button onClick={() => showToast("More options")} className="w-14 h-14 rounded-full border border-gray-200 flex-shrink-0 flex items-center justify-center text-gray-600 hover:bg-gray-50 transition hover:border-gray-300">
             <Plus size={22} />
           </button>
        </div>
      </div>
    </motion.div>
  );
};
