import { useState } from "react";

export default function ChatInput({ onSend }: any) {
  const [prompt, setPrompt] = useState("");

  const handleSubmit = () => {
    if (!prompt) return;
    onSend(prompt);
    setPrompt("");
  };

  return (
    <div className="flex gap-2 p-4 border-t">
      <input
        className="flex-1 p-2 border rounded"
        value={prompt}
        onChange={(e) => setPrompt(e.target.value)}
        placeholder="Enter prompt..."
      />
      <button
        onClick={handleSubmit}
        className="bg-black text-white px-4 py-2 rounded"
      >
        Generate
      </button>
    </div>
  );
}