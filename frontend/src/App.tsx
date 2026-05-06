import { useState } from "react";
import ChatInput from "./components/ChatInput";
import MessageBubble from "./components/MessageBubble";
import Loader from "./components/Loader";

function App() {
  const [messages, setMessages] = useState<any[]>([]);
  const [loading, setLoading] = useState(false);

  const sendPrompt = async (prompt: string) => {
    setMessages((prev) => [...prev, { prompt }]);
    setLoading(true);

    try {
      const res = await fetch("http://localhost:3000/api/generate-image", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ prompt }),
      });

      const data = await res.json();

      setMessages((prev) =>
        prev.map((m, i) =>
          i === prev.length - 1 ? { ...m, image: data.imageUrl } : m
        )
      );
    } catch (err) {
      console.error(err);
    }

    setLoading(false);
  };

  return (
    <div className="h-screen flex flex-col">
      <div className="flex-1 overflow-auto">
        {messages.map((m, i) => (
          <MessageBubble key={i} msg={m} />
        ))}
        {loading && <Loader />}
      </div>

      <ChatInput onSend={sendPrompt} />
    </div>
  );
}

export default App;