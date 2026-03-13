import { useState, useRef, useEffect } from "react";
import { motion, AnimatePresence } from "motion/react";
import { MessageCircle, X, Send, Sparkles, User, Calendar, Zap, Star } from "lucide-react";
import { useNavigate } from "react-router";
import { useApp } from "../context/AppContext";

type Message = {
  id: string;
  text: string;
  isBot: boolean;
  suggestions?: {
    type: "professor" | "event" | "page";
    name: string;
    link: string;
    description?: string;
  }[];
};

export default function Chatbot() {
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState<Message[]>([
    {
      id: "1",
      text: "Sparkles! I'm Pinky the Unicorn. 🦄 I can help you find magical research, legendary professors, or dazzling events. What's on your mind?",
      isBot: true,
    },
  ]);
  const [input, setInput] = useState("");
  const scrollRef = useRef<HTMLDivElement>(null);
  const navigate = useNavigate();
  const { allEvents, getFilteredProfiles } = useApp();

  // Auto-scroll to bottom of thread
  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [messages]);

  const professors = getFilteredProfiles().filter(p => p.role === "professor");
  const alumni = getFilteredProfiles().filter(p => p.role === "alumni");

  function handleSend() {
    if (!input.trim()) return;

    const userMessage: Message = {
      id: Date.now().toString(),
      text: input,
      isBot: false,
    };

    setMessages(prev => [...prev, userMessage]);
    const query = input.toLowerCase();
    
    // Simulate Pinky "thinking"
    setTimeout(() => {
      let botResponse: Message;

      // PERSONALIZED LOGIC: Check for specific names first
      const mentionedProf = professors.find(p => query.includes(p.name.toLowerCase()));
      
      if (mentionedProf) {
        botResponse = {
          id: Date.now().toString(),
          text: `Ooh, ${mentionedProf.name}! They are absolutely brilliant in ${mentionedProf.tags[0]}. Would you like to see their full profile or see who else is like them?`,
          isBot: true,
          suggestions: [
            { type: "professor", name: `View ${mentionedProf.name}`, link: `/app/profile/${mentionedProf.id}` },
            { type: "page", name: "Find similar mentors", link: "/app/discover" }
          ]
        };
      } 
      // PERSONALIZED LOGIC: Context-aware keywords
      else if (query.includes("help") || query.includes("how") || query.includes("what")) {
        botResponse = {
          id: Date.now().toString(),
          text: "I'd love to help! I can scan the whole Nexus galaxy for you. Are we looking for a specific career path or just browsing the stars?",
          isBot: true,
          suggestions: [
            { type: "page", name: "Career Path (Alumni)", link: "/app/discover" },
            { type: "page", name: "Research (Professors)", link: "/app/discover" }
          ]
        };
      }
      // Topic Matching with conversational tone
      else if (query.includes("ml") || query.includes("ai") || query.includes("machine learning")) {
        const mlProfessors = professors.filter(p => p.tags.some(t => t.toLowerCase().includes("ml") || t.toLowerCase().includes("ai")));
        botResponse = {
          id: Date.now().toString(),
          text: `The future is bright! 🤖 I found ${mlProfessors.length} professors working on the "magic" of AI. Who should we visit first?`,
          isBot: true,
          suggestions: mlProfessors.slice(0, 3).map(p => ({
            type: "professor",
            name: p.name,
            link: `/app/profile/${p.id}`,
            description: p.tags.slice(0, 2).join(", ")
          }))
        };
      }
      else {
        // Fallback that acknowledges the specific input
        botResponse = {
          id: Date.now().toString(),
          text: `"${input}" sounds like an exciting quest! While I sharpen my horn, why don't we check out these upcoming events?`,
          isBot: true,
          suggestions: allEvents.slice(0, 2).map(e => ({
            type: "event",
            name: e.title,
            link: "/app/events",
            description: "A great place to start your journey!"
          }))
        };
      }

      setMessages(prev => [...prev, botResponse]);
    }, 600);

    setInput("");
  }

  return (
    <>
      {/* Chat button */}
      <AnimatePresence>
        {!isOpen && (
          <motion.button
            initial={{ scale: 0 }} animate={{ scale: 1 }} exit={{ scale: 0 }}
            onClick={() => setIsOpen(true)}
            className="fixed bottom-6 right-6 z-50 w-14 h-14 bg-gradient-to-br from-[#f02d65] to-[#ba68c8] rounded-full shadow-lg flex items-center justify-center text-white"
          >
            <Star className="w-6 h-6 fill-current" />
          </motion.button>
        )}
      </AnimatePresence>

      {/* Chat window */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: 20 }}
            className="fixed bottom-6 right-6 z-50 w-96 h-[32rem] bg-white border border-pink-100 rounded-2xl shadow-2xl flex flex-col overflow-hidden"
          >
            {/* Header - PINKY BRANDING */}
            <div className="bg-gradient-to-r from-[#f02d65] to-[#ba68c8] px-4 py-3 flex items-center justify-between">
              <div className="flex items-center gap-2">
                <div className="w-8 h-8 bg-white/20 rounded-full flex items-center justify-center">
                  <span className="text-lg">🦄</span>
                </div>
                <div>
                  <h3 className="text-white font-bold text-sm">Pinky the Unicorn</h3>
                  <p className="text-white/80 text-[10px] uppercase tracking-wider font-medium">Nexus Guardian</p>
                </div>
              </div>
              <button onClick={() => setIsOpen(false)} className="text-white/80 hover:text-white"><X className="w-5 h-5" /></button>
            </div>

            {/* Messages */}
            <div ref={scrollRef} className="flex-1 overflow-y-auto p-4 space-y-4 bg-slate-50/50">
              {messages.map((msg) => (
                <div key={msg.id} className={`flex gap-2 ${msg.isBot ? "justify-start" : "justify-end"}`}>
                  {msg.isBot && (
                    <div className="w-8 h-8 bg-pink-100 rounded-full flex items-center justify-center flex-shrink-0 border border-pink-200">
                      <Sparkles className="w-4 h-4 text-pink-500" />
                    </div>
                  )}
                  <div className={`max-w-[80%] ${msg.isBot ? "" : "flex items-center gap-2"}`}>
                    <div className={`px-4 py-2 rounded-2xl text-sm shadow-sm ${
                      msg.isBot ? "bg-white text-gray-800 border border-gray-100" : "bg-[#f02d65] text-white"
                    }`}>
                      {msg.text}
                    </div>
                  </div>
                </div>
              ))}

              {/* Suggestions */}
              {messages[messages.length - 1]?.isBot && messages[messages.length - 1]?.suggestions && (
                <div className="space-y-2 pl-10">
                  {messages[messages.length - 1].suggestions!.map((suggestion, idx) => (
                    <button
                      key={idx}
                      onClick={() => { navigate(suggestion.link); setIsOpen(false); }}
                      className="w-full text-left bg-white border border-pink-50 hover:border-pink-300 rounded-xl p-3 transition-all hover:shadow-md"
                    >
                      <p className="text-xs font-bold text-pink-600 uppercase mb-1">{suggestion.type}</p>
                      <p className="text-sm font-medium text-gray-900">{suggestion.name}</p>
                    </button>
                  ))}
                </div>
              )}
            </div>

            {/* Input */}
            <div className="p-3 bg-white border-t border-gray-100">
              <div className="flex gap-2">
                <input
                  type="text"
                  value={input}
                  onChange={(e) => setInput(e.target.value)}
                  onKeyDown={(e) => e.key === "Enter" && handleSend()}
                  placeholder="Ask Pinky anything..."
                  className="flex-1 bg-gray-50 border border-gray-200 rounded-xl px-4 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-pink-200 transition-all"
                />
                <button
                  onClick={handleSend}
                  disabled={!input.trim()}
                  className="w-10 h-10 bg-pink-500 hover:bg-pink-600 disabled:opacity-30 text-white rounded-xl flex items-center justify-center shadow-lg shadow-pink-200 transition-all"
                >
                  <Send className="w-4 h-4" />
                </button>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}