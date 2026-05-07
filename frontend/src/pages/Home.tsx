import { useState, useRef, useEffect } from "react";
import ChatInput from "../components/ChatInput";
import Header from "../components/Header";
import MessageBubble from "../components/MessageBubble";
import { generateImage } from "../services/api";
import type { Message } from "../types";
import { Plus, MessageSquare, Trash2, Sparkles } from "lucide-react";

export default function Home() {
  const [messages, setMessages] = useState<Message[]>([]);
  const [history, setHistory] = useState<any[]>([]);
  const [loading, setLoading] = useState(false);
  const scrollRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const saved = localStorage.getItem("chat_history");
    if (saved) setHistory(JSON.parse(saved));
  }, []);

  const saveToHistory = (chat: Message[]) => {
    if (chat.length === 0) return;
    const newHistoryItem = {
      id: Date.now(),
      title: chat[chat.length - 1].prompt.substring(0, 40),
      messages: chat,
      date: new Date().toLocaleDateString()
    };
    const updatedHistory = [newHistoryItem, ...history.slice(0, 19)];
    setHistory(updatedHistory);
    localStorage.setItem("chat_history", JSON.stringify(updatedHistory));
  };

  const handleGenerate = async (prompt: string) => {
    try {
      setLoading(true);
      const newMessage: Message = { prompt, loading: true };
      const updatedMessages = [...messages, newMessage];
      setMessages(updatedMessages);

      const data = await generateImage(prompt);

      if (!data.success || !data.imageUrl) {
        throw new Error(data.message || "No image data received");
      }

      const finalMessages = updatedMessages.map((m, i) =>
        i === updatedMessages.length - 1
          ? { ...m, imageUrl: data.imageUrl, loading: false }
          : m
      );

      setMessages(finalMessages);
      saveToHistory(finalMessages);
    } catch (error: any) {
      console.error("GENERATION ERROR:", error);
      setMessages(prev => prev.map((m, i) =>
        i === prev.length - 1 ? { ...m, error: true, loading: false } : m
      ));
    } finally {
      setLoading(false);
    }
  };

  const clearChat = () => setMessages([]);
  const loadFromHistory = (item: any) => setMessages(item.messages);

  useEffect(() => {
    scrollRef.current?.scrollTo({ top: scrollRef.current.scrollHeight, behavior: 'smooth' });
  }, [messages]);

  return (
    <div className="h-screen flex bg-[var(--chatgpt-bg)] text-[var(--chatgpt-text)] overflow-hidden">
      {/* Sidebar - ChatGPT Original Style */}
      <aside className="w-[260px] bg-[var(--chatgpt-sidebar)] flex flex-col hidden lg:flex shrink-0">
        <div className="p-3">
          <button
            onClick={clearChat}
            className="sidebar-item w-full justify-between hover:bg-[#2a2a2a] group"
          >
            <div className="flex items-center gap-3">
              <div className="w-7 h-7 rounded-full bg-white flex items-center justify-center">
                 <Sparkles className="w-4 h-4 text-black" />
              </div>
              <span className="font-medium">New chat</span>
            </div>
            <Plus className="w-4 h-4 text-gray-500 group-hover:text-white" />
          </button>
        </div>

        <div className="flex-1 overflow-y-auto px-3 space-y-1 custom-scrollbar">
          <div className="text-[11px] font-semibold text-gray-500 px-3 uppercase mt-6 mb-2">
            Yesterday
          </div>
          {history.map((item) => (
            <button
              key={item.id}
              onClick={() => loadFromHistory(item)}
              className="sidebar-item w-full group"
            >
              <span className="truncate flex-1 text-left">{item.title}</span>
            </button>
          ))}
        </div>

        <div className="p-3">
          <button
            onClick={() => { localStorage.clear(); setHistory([]); }}
            className="sidebar-item w-full text-red-400/80 hover:bg-red-400/10"
          >
            <Trash2 className="w-4 h-4" />
            Clear conversations
          </button>
        </div>
      </aside>

      {/* Main Content Area */}
      <div className="flex-1 flex flex-col relative h-full min-w-0">
        <Header />

        <main
          ref={scrollRef}
          className="flex-1 overflow-y-auto custom-scrollbar"
        >
          <div className="max-w-3xl mx-auto py-10 px-4">
            {messages.length === 0 ? (
              <div className="h-[60vh] flex flex-col items-center justify-center text-center space-y-6">
                <div className="w-12 h-12 rounded-full border border-white/20 flex items-center justify-center shadow-sm">
                   <Sparkles className="w-6 h-6 text-white" />
                </div>
                <h1 className="text-2xl font-semibold">How can I help you today?</h1>
              </div>
            ) : (
              <div className="space-y-8">
                {messages.map((msg, index) => (
                  <MessageBubble key={index} msg={msg} />
                ))}
              </div>
            )}
          </div>
        </main>

        <div className="max-w-3xl mx-auto w-full px-4 pb-8">
           <ChatInput onSend={handleGenerate} loading={loading} />
           <p className="text-[11px] text-center text-gray-500 mt-3">
             AI can make mistakes. Check important info.
           </p>
        </div>
      </div>
    </div>
  );
}
