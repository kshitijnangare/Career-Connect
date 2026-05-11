import { useState, useRef, useEffect } from 'react';
import { MOCK_CONVERSATIONS } from '../data/mockData.js';
import { useAuth } from '../context/AuthContext.jsx';
import toast from 'react-hot-toast';

// Persist conversations across sessions for demo
const STORAGE_KEY = 'cc_chat_data';

function loadConversations() {
  try { return JSON.parse(localStorage.getItem(STORAGE_KEY)) || MOCK_CONVERSATIONS; }
  catch { return MOCK_CONVERSATIONS; }
}

function saveConversations(data) {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(data));
}

export default function ChatWindow({ onClose, initialConvId = null }) {
  const { user } = useAuth();
  const [conversations, setConversations] = useState(loadConversations);
  const [activeConv, setActiveConv] = useState(initialConvId || conversations[0]?.id);
  const [input, setInput] = useState('');
  const [typing, setTyping] = useState(false);
  const [attachment, setAttachment] = useState(null);
  const messagesEndRef = useRef(null);
  const inputRef = useRef(null);

  const currentConv = conversations.find(c => c.id === activeConv);

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [activeConv, conversations]);

  // Mark as read when switching
  useEffect(() => {
    if (activeConv) {
      setConversations(prev => {
        const updated = prev.map(c => c.id === activeConv ? { ...c, unread: 0 } : c);
        saveConversations(updated);
        return updated;
      });
    }
  }, [activeConv]);

  const sendMessage = (text = input) => {
    if (!text.trim() && !attachment) return;
    const newMsg = {
      id: `m${Date.now()}`,
      from: 'me',
      text: attachment ? `📎 ${attachment} ${text}` : text,
      time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
    };
    setConversations(prev => {
      const updated = prev.map(c => c.id === activeConv ? {
        ...c,
        messages: [...c.messages, newMsg],
        lastMessage: newMsg.text,
        time: 'Just now',
        unread: 0,
      } : c);
      saveConversations(updated);
      return updated;
    });
    setInput('');
    setAttachment(null);

    // Mock employer reply after 1.5s
    setTyping(true);
    setTimeout(() => {
      setTyping(false);
      const replies = [
        'Thanks for your message! We will get back to you shortly.',
        'Great! Please check your email for the next steps.',
        'Our team will review and respond within 24 hours.',
        'Thank you. We appreciate your enthusiasm!',
        'Noted! Could you also share your resume for our records?',
      ];
      const replyMsg = {
        id: `m${Date.now()}r`,
        from: 'employer',
        text: replies[Math.floor(Math.random() * replies.length)],
        time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
      };
      setConversations(prev => {
        const updated = prev.map(c => c.id === activeConv ? {
          ...c, messages: [...c.messages, replyMsg], lastMessage: replyMsg.text, time: 'Just now',
        } : c);
        saveConversations(updated);
        return updated;
      });
    }, 1500);
  };

  const handleKey = (e) => {
    if (e.key === 'Enter' && !e.shiftKey) { e.preventDefault(); sendMessage(); }
  };

  const handleFileUpload = (e) => {
    const file = e.target.files[0];
    if (file) { setAttachment(file.name); toast.success(`${file.name} attached`); }
  };

  const totalUnread = conversations.reduce((s, c) => s + (c.unread || 0), 0);

  return (
    <div className="fixed bottom-4 right-4 z-50 flex flex-col" style={{ width: 380, height: 560 }}>
      {/* Window frame */}
      <div className="flex flex-col h-full rounded-2xl overflow-hidden shadow-2xl border border-white/20" style={{ background: '#111827' }}>
        {/* Header */}
        <div className="flex items-center gap-3 px-4 py-3 border-b border-white/10" style={{ background: '#1f2937' }}>
          <div className="w-8 h-8 rounded-full bg-gradient-to-br from-indigo-500 to-teal-500 flex items-center justify-center text-white text-sm font-bold">
            💬
          </div>
          <div className="flex-1">
            <p className="text-white font-semibold text-sm">Messages</p>
            {totalUnread > 0 && <p className="text-indigo-400 text-xs">{totalUnread} unread</p>}
          </div>
          <button onClick={onClose} className="text-gray-400 hover:text-white transition-colors text-lg leading-none" id="chat-close">✕</button>
        </div>

        <div className="flex flex-1 overflow-hidden">
          {/* Sidebar – conversations */}
          <div className="w-32 border-r border-white/10 overflow-y-auto" style={{ background: '#1a2332' }}>
            {conversations.map(conv => (
              <button
                key={conv.id}
                onClick={() => setActiveConv(conv.id)}
                id={`conv-${conv.id}`}
                className={`w-full text-left px-2 py-3 border-b border-white/5 flex flex-col gap-0.5 transition-colors ${conv.id === activeConv ? 'bg-indigo-600/20' : 'hover:bg-white/5'}`}
              >
                <div className="flex items-center justify-between">
                  <span className="text-lg">{conv.avatar}</span>
                  {conv.unread > 0 && (
                    <span className="w-4 h-4 bg-indigo-500 text-white text-xs rounded-full flex items-center justify-center font-bold">{conv.unread}</span>
                  )}
                </div>
                <p className="text-white text-xs font-medium leading-tight truncate">{conv.with.split('(')[0].trim()}</p>
                <p className="text-gray-500 text-xs truncate">{conv.lastMessage.slice(0, 25)}...</p>
              </button>
            ))}
          </div>

          {/* Main chat area */}
          <div className="flex-1 flex flex-col overflow-hidden">
            {/* Conversation header */}
            {currentConv && (
              <div className="px-3 py-2 border-b border-white/10 flex items-center gap-2" style={{ background: '#1e2a3a' }}>
                <span className="text-lg">{currentConv.avatar}</span>
                <div>
                  <p className="text-white font-medium text-xs">{currentConv.with}</p>
                  <p className="text-green-400 text-xs">● Online</p>
                </div>
              </div>
            )}

            {/* Messages */}
            <div className="flex-1 overflow-y-auto px-3 py-2 space-y-2">
              {currentConv?.messages.map(msg => (
                <div key={msg.id} className={`flex ${msg.from === 'me' ? 'justify-end' : 'justify-start'}`}>
                  <div className={`max-w-[80%] rounded-xl px-3 py-2 text-xs ${msg.from === 'me' ? 'bg-indigo-600 text-white' : 'bg-white/10 text-gray-200'}`}>
                    <p className="leading-relaxed">{msg.text}</p>
                    <p className={`text-xs mt-0.5 ${msg.from === 'me' ? 'text-indigo-200' : 'text-gray-500'}`}>{msg.time}</p>
                  </div>
                </div>
              ))}

              {/* Typing indicator */}
              {typing && (
                <div className="flex justify-start">
                  <div className="bg-white/10 rounded-xl px-3 py-2">
                    <div className="flex gap-1 items-center">
                      <div className="w-1.5 h-1.5 bg-gray-400 rounded-full animate-bounce" style={{ animationDelay: '0ms' }} />
                      <div className="w-1.5 h-1.5 bg-gray-400 rounded-full animate-bounce" style={{ animationDelay: '150ms' }} />
                      <div className="w-1.5 h-1.5 bg-gray-400 rounded-full animate-bounce" style={{ animationDelay: '300ms' }} />
                    </div>
                  </div>
                </div>
              )}
              <div ref={messagesEndRef} />
            </div>

            {/* Attachment preview */}
            {attachment && (
              <div className="px-3 py-1 bg-indigo-600/20 flex items-center gap-2 text-xs text-indigo-300">
                <span>📎 {attachment}</span>
                <button onClick={() => setAttachment(null)} className="text-red-400 ml-auto">✕</button>
              </div>
            )}

            {/* Input area */}
            <div className="px-3 py-2 border-t border-white/10 flex items-center gap-2">
              <label className="cursor-pointer text-gray-400 hover:text-white transition-colors" title="Attach file">
                <input type="file" className="hidden" onChange={handleFileUpload} id="chat-file-input" />
                📎
              </label>
              <input
                ref={inputRef}
                className="flex-1 bg-white/5 border border-white/10 rounded-xl px-3 py-2 text-white text-xs placeholder-gray-500 focus:outline-none focus:ring-1 focus:ring-indigo-500"
                placeholder="Type a message..."
                value={input}
                onChange={e => setInput(e.target.value)}
                onKeyDown={handleKey}
                id="chat-input"
              />
              <button
                onClick={() => sendMessage()}
                disabled={!input.trim() && !attachment}
                className="w-8 h-8 bg-indigo-600 hover:bg-indigo-700 disabled:opacity-40 rounded-xl flex items-center justify-center transition-colors"
                id="chat-send"
              >
                <svg className="w-4 h-4 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 19l9 2-9-18-9 18 9-2zm0 0v-8" />
                </svg>
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

// ── Chat FAB (floating action button) ─────────────────────────
export function ChatFAB() {
  const [open, setOpen] = useState(false);
  const [conversations] = useState(loadConversations);
  const unread = conversations.reduce((s, c) => s + (c.unread || 0), 0);

  return (
    <>
      {!open && (
        <button
          onClick={() => setOpen(true)}
          id="chat-fab"
          className="fixed bottom-4 right-4 z-40 w-14 h-14 bg-indigo-600 hover:bg-indigo-700 rounded-full shadow-xl flex items-center justify-center text-white text-xl transition-transform hover:scale-110 active:scale-95"
          title="Open Messages"
        >
          💬
          {unread > 0 && (
            <span className="absolute -top-1 -right-1 w-5 h-5 bg-red-500 text-white text-xs rounded-full flex items-center justify-center font-bold">{unread}</span>
          )}
        </button>
      )}
      {open && <ChatWindow onClose={() => setOpen(false)} />}
    </>
  );
}
