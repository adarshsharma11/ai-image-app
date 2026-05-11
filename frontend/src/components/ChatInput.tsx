import { useState, useRef } from "react";
import { Send, Image as ImageIcon, Paperclip } from "lucide-react";

export default function ChatInput({ onSend, loading }: any) {
  const [prompt, setPrompt] = useState("");
  const textareaRef = useRef<HTMLTextAreaElement>(null);

  const handleSubmit = (e?: React.FormEvent) => {
    e?.preventDefault();
    if (!prompt.trim() || loading) return;
    onSend(prompt);
    setPrompt("");
    if (textareaRef.current) {
      textareaRef.current.style.height = 'auto';
    }
  };

  return (
    <div className="w-full">
      <div className="input-container flex items-end gap-2">
        <button className="p-2 text-gray-400 hover:text-white transition-colors">
          <Paperclip className="w-5 h-5" />
        </button>
        
        <textarea
          ref={textareaRef}
          rows={1}
          value={prompt}
          onChange={(e: any) => {
            setPrompt(e.target.value);
            e.target.style.height = 'auto';
            e.target.style.height = e.target.scrollHeight + 'px';
          }}
          onKeyDown={(e) => {
            if (e.key === 'Enter' && !e.shiftKey) {
              e.preventDefault();
              handleSubmit();
            }
          }}
          placeholder="Message ChatGPT..."
          className="flex-1 bg-transparent border-none outline-none py-2 text-[15px] text-[#ececec] placeholder:text-gray-500 resize-none max-h-48 overflow-y-auto"
        />

        <button
          onClick={() => handleSubmit()}
          disabled={!prompt.trim() || loading}
          className={`p-2 rounded-lg transition-all ${
            prompt.trim() && !loading 
              ? "bg-white text-black" 
              : "text-gray-600 cursor-not-allowed"
          }`}
        >
          <Send className={`w-4 h-4 ${loading ? 'animate-pulse' : ''}`} />
        </button>
      </div>
    </div>
  );
}
