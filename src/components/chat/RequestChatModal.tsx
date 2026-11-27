import React, { useState, useEffect, useRef } from 'react';
import { useApp } from '../../context/AppContext';
import { 
  Send, 
  X, 
  Phone, 
  ShieldCheck, 
  Truck, 
  MapPin, 
  Clock, 
  MessageSquare,
  Sparkles,
  Info
} from 'lucide-react';
import { ScrapRequest, Kabadiwala } from '../../types';

interface RequestChatModalProps {
  isOpen: boolean;
  onClose: () => void;
  requestId: string;
  onStartCall?: () => void;
}

export const RequestChatModal: React.FC<RequestChatModalProps> = ({
  isOpen,
  onClose,
  requestId,
  onStartCall,
}) => {
  const { 
    currentUser, 
    activeRole, 
    getMessagesForRequest, 
    sendMessage, 
    getRequestById, 
    getKabadiwalaById,
    t
  } = useApp();

  const [inputVal, setInputVal] = useState('');
  const messagesEndRef = useRef<HTMLDivElement>(null);

  const request = getRequestById(requestId);
  const kabadiwala = request ? getKabadiwalaById(request.kabadiwalaId) : null;
  const messages = getMessagesForRequest(requestId);

  // Auto scroll to bottom
  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages, isOpen]);

  if (!isOpen || !request) return null;

  const partnerName = activeRole === 'customer' 
    ? (kabadiwala?.name || 'Rajesh Kumar (Collector)')
    : (request.customerName || 'Priya Sharma (Customer)');
  
  const partnerPhoto = activeRole === 'customer'
    ? (kabadiwala?.photo || 'https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?w=200&auto=format&fit=crop&q=80')
    : 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=200&auto=format&fit=crop&q=80';

  // Role-based Quick Replies
  const QUICK_REPLIES = activeRole === 'customer' 
    ? [
        'Scrap is packed and ready! 📦',
        'Are you nearby? 🚚',
        'Please come to the 2nd floor staircase 🏢',
        'Added extra newspaper carton as well 📰',
      ]
    : [
        'I have reached your gate 📍',
        'Carrying calibrated digital scale ⚖️',
        'Running 5 mins late due to traffic ⏱️',
        'Please bring the scrap outside 🚪',
      ];

  const handleSend = (textToSend?: string) => {
    const text = (textToSend || inputVal).trim();
    if (!text) return;

    sendMessage(requestId, text, activeRole);
    setInputVal('');
  };

  return (
    <div className="fixed inset-0 z-50 bg-slate-900/40 backdrop-blur-xs flex items-center justify-center p-3 sm:p-4 animate-in fade-in duration-150">
      <div className="bg-white rounded-3xl w-full max-w-lg h-[600px] max-h-[90vh] border border-slate-200 shadow-2xl flex flex-col overflow-hidden animate-in zoom-in-95 duration-150">
        {/* Header */}
        <div className="p-3.5 sm:p-4 bg-slate-900 text-white flex items-center justify-between shrink-0 shadow-xs">
          <div className="flex items-center gap-3">
            <div className="relative">
              <img
                src={partnerPhoto}
                alt={partnerName}
                className="w-10 h-10 rounded-full object-cover border border-emerald-400"
              />
              <span className="absolute bottom-0 right-0 w-3 h-3 rounded-full bg-emerald-500 ring-2 ring-slate-900"></span>
            </div>
            <div>
              <div className="flex items-center gap-1.5">
                <h3 className="font-extrabold text-sm text-white">{partnerName}</h3>
                <span className="text-[10px] font-bold bg-emerald-500/20 text-emerald-300 px-1.5 py-0.5 rounded">
                  {activeRole === 'customer' ? 'Verified Collector' : 'Customer'}
                </span>
              </div>
              <p className="text-[11px] text-slate-300">
                Order #{request.id} • {request.scrapCategory} ({request.quantity} {request.unit})
              </p>
            </div>
          </div>

          <div className="flex items-center gap-1.5">
            {onStartCall && (
              <button
                onClick={onStartCall}
                title="Call Collector"
                className="p-2 bg-emerald-600 hover:bg-emerald-500 text-white rounded-xl transition shadow-xs flex items-center gap-1 text-xs font-bold"
              >
                <Phone className="w-3.5 h-3.5" />
                <span className="hidden sm:inline">Call</span>
              </button>
            )}
            <button
              onClick={onClose}
              className="p-2 text-slate-400 hover:text-white rounded-xl hover:bg-white/10 transition"
            >
              <X className="w-5 h-5" />
            </button>
          </div>
        </div>

        {/* Live Status Sub-banner */}
        <div className="bg-emerald-50 px-4 py-2 border-b border-emerald-100 flex items-center justify-between text-[11px] text-emerald-900 shrink-0">
          <div className="flex items-center gap-1.5">
            <Truck className="w-3.5 h-3.5 text-emerald-600" />
            <span>Status: <strong>{request.status}</strong></span>
          </div>
          <span className="text-[11px] text-slate-500">
            {request.time || '10:00 AM - 12:00 PM'}
          </span>
        </div>

        {/* Message Log */}
        <div className="flex-1 overflow-y-auto p-4 space-y-3 bg-slate-50/60">
          {messages.length === 0 ? (
            <div className="text-center py-12 text-slate-400 space-y-2">
              <MessageSquare className="w-8 h-8 mx-auto text-slate-300" />
              <p className="text-xs font-medium">Start conversation regarding Pickup #{request.id}</p>
              <p className="text-[11px] text-slate-400">Use quick replies below or type a custom message</p>
            </div>
          ) : (
            messages.map((msg) => {
              const isMe = msg.senderRole === activeRole;
              const isSystem = msg.senderRole === 'system';

              if (isSystem) {
                return (
                  <div key={msg.id} className="text-center my-2">
                    <span className="inline-block bg-slate-200 text-slate-700 text-[10px] font-semibold px-3 py-1 rounded-full">
                      {msg.text}
                    </span>
                  </div>
                );
              }

              return (
                <div
                  key={msg.id}
                  className={`flex flex-col ${isMe ? 'items-end' : 'items-start'}`}
                >
                  <span className="text-[10px] font-semibold text-slate-400 mb-0.5 px-1">
                    {msg.senderName}
                  </span>
                  <div
                    className={`max-w-[80%] p-3 rounded-2xl text-xs sm:text-[13px] leading-relaxed shadow-xs ${
                      isMe
                        ? 'bg-emerald-600 text-white rounded-tr-xs font-medium'
                        : 'bg-white text-slate-800 border border-slate-200/90 rounded-tl-xs'
                    }`}
                  >
                    {msg.text}
                  </div>
                  <span className="text-[9px] text-slate-400 mt-1 px-1">{msg.timestamp}</span>
                </div>
              );
            })
          )}
          <div ref={messagesEndRef} />
        </div>

        {/* Quick Reply Chips */}
        <div className="px-3 pt-2 pb-1 bg-white border-t border-slate-100 shrink-0">
          <div className="flex items-center gap-1.5 overflow-x-auto pb-1 scrollbar-none">
            {QUICK_REPLIES.map((reply, i) => (
              <button
                key={i}
                onClick={() => handleSend(reply)}
                className="px-2.5 py-1.5 rounded-xl bg-slate-100 hover:bg-emerald-50 hover:text-emerald-900 hover:border-emerald-300 border border-slate-200 text-slate-700 text-[11px] font-medium whitespace-nowrap transition shrink-0"
              >
                {reply}
              </button>
            ))}
          </div>
        </div>

        {/* Input Bar */}
        <div className="p-3 bg-white border-t border-slate-200 shrink-0">
          <form
            onSubmit={(e) => {
              e.preventDefault();
              handleSend();
            }}
            className="flex items-center gap-2"
          >
            <input
              type="text"
              value={inputVal}
              onChange={(e) => setInputVal(e.target.value)}
              placeholder="Type message for collector..."
              className="flex-1 px-3.5 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-xs focus:ring-2 focus:ring-emerald-500 focus:bg-white outline-none"
            />
            <button
              type="submit"
              disabled={!inputVal.trim()}
              className="p-2.5 bg-emerald-600 hover:bg-emerald-700 disabled:opacity-40 text-white rounded-xl transition shadow-xs shrink-0"
            >
              <Send className="w-4 h-4" />
            </button>
          </form>
        </div>
      </div>
    </div>
  );
};
