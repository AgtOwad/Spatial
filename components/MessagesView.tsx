
import React, { useState } from 'react';
import { Search, Edit, Phone, Video, MoreVertical, Send, Mic, Paperclip, Image as ImageIcon } from 'lucide-react';
import { PageTransition } from './ui/PageTransition';
import { IconButton } from './ui/IconButton';
import { motion, AnimatePresence } from 'framer-motion';

const CONTACTS = [
  { id: 1, name: "Architecture 101", msg: "Sarah: Has anyone started the...", time: "2m", unread: 2, avatar: "https://ui-avatars.com/api/?name=Arch&background=random" },
  { id: 2, name: "Prof. Anderson", msg: "Please review the attached...", time: "1h", unread: 0, avatar: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=100&auto=format&fit=crop&q=60" },
  { id: 3, name: "Study Group A", msg: "Mike: I'll bring the coffee!", time: "3h", unread: 0, avatar: "https://ui-avatars.com/api/?name=SG&background=random" },
  { id: 4, name: "Sarah Chen", msg: "Thanks for the help!", time: "1d", unread: 0, avatar: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=100&auto=format&fit=crop&q=60" },
];

export const MessagesView: React.FC = () => {
  const [activeContact, setActiveContact] = useState(1);
  const [search, setSearch] = useState('');
  const [messageInput, setMessageInput] = useState('');
  const [mockMessages, setMockMessages] = useState([
    { id: 1, text: "Has anyone started the perspective assignment?", sender: "other", name: "Sarah Chen", avatar: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=100&auto=format&fit=crop&q=60" },
    { id: 2, text: "Yeah, I started yesterday. Use the guide provided in Module 2!", sender: "me", name: "Me", avatar: "https://picsum.photos/100/100?random=1" }
  ]);

  const filteredContacts = CONTACTS.filter(c => 
    c.name.toLowerCase().includes(search.toLowerCase())
  );

  const handleSend = () => {
    if (!messageInput.trim()) return;
    const newMsg = {
      id: Date.now(),
      text: messageInput,
      sender: "me",
      name: "Me",
      avatar: "https://picsum.photos/100/100?random=1"
    };
    setMockMessages([...mockMessages, newMsg]);
    setMessageInput('');
  };

  return (
    <PageTransition className="flex flex-col xl:flex-row h-full bg-[#f2f1f6] rounded-[3rem] p-6 gap-6 overflow-hidden">
       {/* Left List */}
       <div className="w-full xl:w-[350px] bg-white rounded-[2.5rem] p-6 flex flex-col h-full shadow-sm">
           <div className="flex justify-between items-center mb-6 px-2">
               <h2 className="text-2xl font-medium text-gray-900">Messages</h2>
               <IconButton icon={Edit} />
           </div>
           
           <div className="relative mb-6">
               <input 
                 type="text" 
                 value={search}
                 onChange={(e) => setSearch(e.target.value)}
                 placeholder="Search messages" 
                 className="w-full bg-gray-50 rounded-2xl py-3 pl-10 pr-4 text-sm focus:outline-none focus:ring-2 focus:ring-purple-100 transition" 
                />
               <Search size={16} className="absolute left-4 top-3.5 text-gray-400" />
           </div>

           <div className="flex-1 overflow-y-auto space-y-2 scrollbar-hide">
               {filteredContacts.map(contact => (
                   <motion.div 
                     key={contact.id} 
                     onClick={() => setActiveContact(contact.id)}
                     whileHover={{ scale: 1.02 }}
                     whileTap={{ scale: 0.98 }}
                     className={`flex items-center gap-4 p-4 rounded-[1.5rem] cursor-pointer transition-colors relative
                       ${activeContact === contact.id ? 'bg-[#f2ebf6]' : 'hover:bg-gray-50'}
                     `}
                   >
                       {activeContact === contact.id && (
                         <motion.div 
                           layoutId="activeContact"
                           className="absolute inset-0 bg-[#f2ebf6] rounded-[1.5rem] z-0"
                         />
                       )}
                       <div className="relative z-10">
                           <img src={contact.avatar} alt="" className="w-12 h-12 rounded-full object-cover shadow-sm" />
                           {contact.unread > 0 && <div className="absolute -top-1 -right-1 w-5 h-5 bg-red-500 border-2 border-white rounded-full flex items-center justify-center text-[10px] text-white font-bold animate-bounce">{contact.unread}</div>}
                       </div>
                       <div className="flex-1 min-w-0 z-10">
                           <div className="flex justify-between items-baseline mb-0.5">
                               <h4 className="font-semibold text-gray-900 text-sm">{contact.name}</h4>
                               <span className="text-[11px] text-gray-400">{contact.time}</span>
                           </div>
                           <p className={`text-xs truncate ${contact.unread > 0 ? 'text-gray-900 font-medium' : 'text-gray-500'}`}>{contact.msg}</p>
                       </div>
                   </motion.div>
               ))}
           </div>
       </div>

       {/* Right Chat Area */}
       <div className="flex-1 bg-white rounded-[2.5rem] p-8 flex flex-col h-full shadow-sm relative overflow-hidden border border-gray-50">
           {/* Header */}
           <div className="flex justify-between items-center pb-6 border-b border-gray-100 mb-6">
               <div className="flex items-center gap-4">
                   <img src={CONTACTS.find(c => c.id === activeContact)?.avatar} className="w-12 h-12 rounded-full shadow-sm" alt="" />
                   <div>
                       <h3 className="font-semibold text-lg text-gray-900">{CONTACTS.find(c => c.id === activeContact)?.name}</h3>
                       <p className="text-xs text-green-500 font-medium flex items-center gap-1">
                         <span className="w-1.5 h-1.5 bg-green-500 rounded-full animate-pulse"></span> Online
                       </p>
                   </div>
               </div>
               <div className="flex gap-3">
                   <IconButton icon={Phone} />
                   <IconButton icon={Video} />
                   <IconButton icon={MoreVertical} />
               </div>
           </div>

           {/* Chat Body */}
           <div className="flex-1 overflow-y-auto scrollbar-hide space-y-6 mb-6 pr-2">
               <div className="flex justify-center"><span className="text-xs text-gray-300 font-medium bg-gray-50 px-3 py-1 rounded-full">Today</span></div>
               
               <AnimatePresence>
                   {mockMessages.map((msg) => (
                       <motion.div 
                           key={msg.id}
                           initial={{ opacity: 0, y: 20 }} 
                           animate={{ opacity: 1, y: 0 }}
                           className={`flex gap-4 ${msg.sender === 'me' ? 'flex-row-reverse' : ''}`}
                       >
                           <img src={msg.avatar} className="w-10 h-10 rounded-full mt-1 shadow-sm" alt="" />
                           <div className={msg.sender === 'me' ? 'items-end flex flex-col' : ''}>
                               {msg.sender !== 'me' && <span className="text-xs text-gray-400 ml-1 mb-1 block">{msg.name}</span>}
                               <div className={`${msg.sender === 'me' ? 'bg-black text-white rounded-tr-sm' : 'bg-gray-100 text-gray-800 rounded-tl-sm'} py-3 px-5 rounded-3xl max-w-md text-sm leading-relaxed shadow-sm`}>
                                   {msg.text}
                               </div>
                           </div>
                       </motion.div>
                   ))}
               </AnimatePresence>
           </div>

           {/* Input */}
           <div className="bg-gray-50 p-2 rounded-[2rem] flex items-center gap-2 relative">
               <IconButton icon={Paperclip} size="md" className="bg-white shadow-sm text-gray-500" />
               <IconButton icon={ImageIcon} size="md" className="bg-white shadow-sm text-gray-500" />
               <input 
                 type="text" 
                 value={messageInput}
                 onChange={(e) => setMessageInput(e.target.value)}
                 onKeyDown={(e) => e.key === 'Enter' && handleSend()}
                 placeholder="Type a message..." 
                 className="flex-1 bg-transparent border-none focus:ring-0 text-sm text-gray-800 px-2" 
               />
               <IconButton icon={Mic} size="md" className="bg-white shadow-sm text-gray-500" />
               <motion.button 
                 whileHover={{ scale: 1.1 }} 
                 whileTap={{ scale: 0.9 }} 
                 onClick={handleSend}
                 className="w-10 h-10 rounded-full bg-purple-600 flex items-center justify-center text-white shadow-md hover:bg-purple-700"
               >
                 <Send size={18} className="ml-0.5" />
               </motion.button>
           </div>
       </div>
    </PageTransition>
  );
};
