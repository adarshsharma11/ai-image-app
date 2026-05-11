import { Sparkles, Download, Eye } from "lucide-react";
import type { Message } from "../types";

type Props = {
  msg: Message;
};

export default function MessageBubble({ msg }: Props) {
  const handleDownload = async (url: string) => {
    try {
      const response = await fetch(url);
      const blob = await response.blob();
      const blobUrl = window.URL.createObjectURL(blob);
      const link = document.createElement('a');
      link.href = blobUrl;
      link.download = `apscore-visual-${Date.now()}.png`;
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);
      window.URL.revokeObjectURL(blobUrl);
    } catch (err) {
      console.error("Download failed", err);
    }
  };

  return (
    <div className="space-y-8 animate-slide-up">
      {/* User Message - ChatGPT Style Pill */}
      <div className="flex flex-col items-end">
        <div className="bg-[#2f2f2f] px-5 py-2.5 rounded-[1.5rem] max-w-[80%]">
          <p className="text-[#ececec] leading-relaxed text-[15px]">
            {msg.prompt}
          </p>
        </div>
      </div>

      {/* Assistant Response */}
      <div className="flex gap-4 md:gap-5 items-start">
        <div className="w-8 h-8 rounded-full border border-white/10 flex items-center justify-center shrink-0 bg-transparent">
          <Sparkles className="w-5 h-5 text-white" />
        </div>
        
        <div className="flex-1 min-w-0 space-y-4">
          {msg.loading ? (
            <div className="flex items-center gap-2 text-gray-500 italic text-sm">
               <div className="w-1 h-1 bg-gray-500 rounded-full animate-bounce" />
               <div className="w-1 h-1 bg-gray-500 rounded-full animate-bounce [animation-delay:0.2s]" />
               <div className="w-1 h-1 bg-gray-500 rounded-full animate-bounce [animation-delay:0.4s]" />
               <span className="ml-1">Generating visual...</span>
            </div>
          ) : msg.error ? (
            <div className="text-red-400 text-sm">
              Generation failed. Please try again.
            </div>
          ) : msg.imageUrl ? (
            <div className="group relative w-full max-w-2xl">
              <div className="rounded-xl overflow-hidden border border-white/10 bg-[#2f2f2f] shadow-sm">
                <img
                  src={msg.imageUrl}
                  alt="AI Generated"
                  className="w-full h-auto object-contain max-h-[600px]"
                />
              </div>
              
              <div className="mt-3 flex items-center gap-2">
                 <button 
                  onClick={() => handleDownload(msg.imageUrl!)}
                  className="p-1.5 hover:bg-white/10 rounded-lg text-gray-400 transition-colors"
                  title="Download"
                >
                  <Download className="w-4 h-4" />
                </button>
                <button 
                  onClick={() => window.open(msg.imageUrl, '_blank')}
                  className="p-1.5 hover:bg-white/10 rounded-lg text-gray-400 transition-colors"
                  title="Fullscreen"
                >
                  <Eye className="w-4 h-4" />
                </button>
              </div>
            </div>
          ) : null}
        </div>
      </div>
    </div>
  );
}