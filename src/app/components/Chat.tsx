import { useState } from "react";
import { X, Send, MessageSquare } from "lucide-react";
import { motion, AnimatePresence } from "motion/react";
import { chatMessages, professors, alumni, students } from "../data/mockData";

interface ChatProps {
  recipientId: string;
  onClose: () => void;
}

export function Chat({ recipientId, onClose }: ChatProps) {
  const [message, setMessage] = useState("");
  const [messages, setMessages] = useState(chatMessages.filter(
    msg => msg.receiverId === recipientId || msg.senderId === recipientId
  ));
  
  const allProfiles = [...professors, ...alumni, ...students];
  const recipient = allProfiles.find(p => p.id === recipientId);
  
  if (!recipient) return null;

  function handleSend() {
    if (!message.trim()) return;
    
    const newMessage = {
      id: `msg-${Date.now()}`,
      senderId: "student-1",
      receiverId: recipientId,
      message: message.trim(),
      timestamp: new Date().toISOString(),
      read: false,
    };
    
    setMessages([...messages, newMessage]);
    setMessage("");
  }

  return (
    <div className="flex flex-col h-full bg-white">
      {/* Header */}
      <div className="flex items-center gap-3 p-4 border-b border-gray-200">
        <img 
          src={recipient.avatar} 
          alt={recipient.name} 
          className="w-10 h-10 rounded-lg object-cover"
        />
        <div className="flex-1">
          <p className="font-semibold text-sm">{recipient.name}</p>
          <p className="text-xs text-[#605e57]">
            {recipient.role === "professor" 
              ? `${recipient.title} · ${recipient.department}`
              : recipient.role === "alumni"
              ? `${recipient.jobTitle} @ ${recipient.company}`
              : `${recipient.program}`
            }
          </p>
        </div>
        <button
          onClick={onClose}
          className="text-[#605e57] hover:text-black transition-colors"
        >
          <X className="w-5 h-5" />
        </button>
      </div>

      {/* Messages */}
      <div className="flex-1 overflow-y-auto p-4 space-y-3">
        {messages.length === 0 ? (
          <div className="flex flex-col items-center justify-center h-full text-center">
            <MessageSquare className="w-12 h-12 text-gray-300 mb-3" />
            <p className="text-[#605e57] text-sm">No messages yet</p>
            <p className="text-xs text-[#605e57] mt-1">Start the conversation!</p>
          </div>
        ) : (
          messages.map((msg) => {
            const isSender = msg.senderId === "student-1";
            return (
              <div
                key={msg.id}
                className={`flex ${isSender ? "justify-end" : "justify-start"}`}
              >
                <div
                  className={`max-w-[70%] rounded-2xl px-4 py-2 ${
                    isSender
                      ? "bg-[#1e3765] text-white"
                      : "bg-gray-100 text-black"
                  }`}
                >
                  <p className="text-sm">{msg.message}</p>
                  <p className={`text-xs mt-1 ${isSender ? "text-white/70" : "text-[#605e57]"}`}>
                    {new Date(msg.timestamp).toLocaleTimeString([], { 
                      hour: '2-digit', 
                      minute: '2-digit' 
                    })}
                  </p>
                </div>
              </div>
            );
          })
        )}
      </div>

      {/* Input */}
      <div className="p-4 border-t border-gray-200">
        <div className="flex items-center gap-2">
          <input
            type="text"
            value={message}
            onChange={(e) => setMessage(e.target.value)}
            onKeyPress={(e) => e.key === "Enter" && handleSend()}
            placeholder="Type a message..."
            className="flex-1 bg-gray-50 border border-gray-300 rounded-lg px-4 py-2 text-sm placeholder:text-[#605e57] focus:outline-none focus:border-[#1e3765] transition-colors"
          />
          <button
            onClick={handleSend}
            disabled={!message.trim()}
            className="bg-[#1e3765] hover:bg-[#2a4a8a] disabled:opacity-50 disabled:cursor-not-allowed text-white p-2 rounded-lg transition-all"
          >
            <Send className="w-5 h-5" />
          </button>
        </div>
        <p className="text-xs text-[#605e57] mt-2">
          Use chat for meeting confirmation and research inquiries
        </p>
      </div>
    </div>
  );
}

interface ChatButtonProps {
  recipientId: string;
}

export function ChatButton({ recipientId }: ChatButtonProps) {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <>
      <button
        onClick={() => setIsOpen(true)}
        className="flex items-center gap-2 bg-white border border-gray-300 hover:border-[#1e3765] text-[#1e3765] px-4 py-2 rounded-lg text-sm font-medium transition-all"
      >
        <MessageSquare className="w-4 h-4" />
        Message
      </button>

      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 flex items-end justify-end p-4 bg-black/20 backdrop-blur-sm"
            onClick={() => setIsOpen(false)}
          >
            <motion.div
              initial={{ opacity: 0, y: 20, scale: 0.95 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 20, scale: 0.95 }}
              className="w-full max-w-md h-[600px] bg-white rounded-2xl shadow-2xl overflow-hidden"
              onClick={(e) => e.stopPropagation()}
            >
              <Chat recipientId={recipientId} onClose={() => setIsOpen(false)} />
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
