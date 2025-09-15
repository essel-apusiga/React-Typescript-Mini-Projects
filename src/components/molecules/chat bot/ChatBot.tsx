import { useState, useEffect, useRef, useCallback } from "react";
import { SendIcon, TrashIcon } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import ReactMarkdown from "react-markdown";
import remarkGfm from "remark-gfm";
import rehypeRaw from "rehype-raw";
import { GoogleGenAI } from "@google/genai";

type Message = {
  role: "user" | "model";
  content: string;
  timestamp?: string; // Added for timestamps
};

export default function ChatBot() {
  const [messages, setMessages] = useState<Message[]>([
    { role: "model", content: "Hello! How can I assist you today?", timestamp: new Date().toLocaleTimeString() },
  ]);
  const [input, setInput] = useState("");
  const [loading, setLoading] = useState(false);
  const chatContainerRef = useRef<HTMLUListElement>(null);

  const ai = new GoogleGenAI({ apiKey: import.meta.env.VITE_GEMINI_API_KEY });
  
  useEffect(() => {
    if (chatContainerRef.current) {
      chatContainerRef.current.scrollTop = chatContainerRef.current.scrollHeight;
    }
  }, [messages]);
  
  const askGemini = async (userInput: string): Promise<string> => {
    try {
      const response = await ai.models.generateContent({
        model: "gemini-1.5-flash",
        contents: [{ role: "user", parts: [{ text: userInput }] }],
      });
      const fullResponse =
        response.candidates?.[0]?.content?.parts?.[0]?.text ?? "Sorry, I couldn't generate a response.";
      return fullResponse;
    } catch (error) {
      console.error("Error calling Gemini API:", error);
      throw error;
    }
  };

  const handleSend = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!input.trim() || loading) return;

    const userMessage: Message = { role: "user", content: input, timestamp: new Date().toLocaleTimeString() };
    const newMessages = [...messages, userMessage];
    
    setMessages(newMessages);
    setInput("");
    setLoading(true);

    try {
      const reply = await askGemini(input);
      setMessages([...newMessages, { role: "model", content: reply, timestamp: new Date().toLocaleTimeString() }]);
    } catch (error) {
      console.error("Error:", error);
      setMessages([...newMessages, { 
        role: "model", 
        content: "Sorry, I encountered an error. Please try again.",
        timestamp: new Date().toLocaleTimeString()
      }]);
    } finally {
      setLoading(false);
    }
  };

  const handleClearChat = () => {
    setMessages([{ role: "model", content: "Hello! How can I assist you today?", timestamp: new Date().toLocaleTimeString() }]);
  };

  const renderMarkdown = useCallback(
    (content: string) => (
      <div className="prose dark:prose-invert max-w-none">
        <ReactMarkdown
          remarkPlugins={[remarkGfm]}
          rehypePlugins={[rehypeRaw]}
        >
          {content}
        </ReactMarkdown>
      </div>
    ),
    []
  );

  return (
    <div className="flex min-h-screen items-center justify-center bg-gray-100 dark:bg-gray-900 px-4 py-4">
      <section className="w-full max-w-[700px] bg-white dark:bg-gray-800 rounded-2xl shadow-2xl flex flex-col h-[600px] overflow-hidden">
        {/* Header */}
        <header className="flex items-center justify-between p-4 border-b border-gray-300 dark:border-gray-700 bg-gray-50 dark:bg-gray-900">
          <h1 className="text-lg font-semibold text-gray-900 dark:text-white">AI ChatBot</h1>
          <div className="flex items-center gap-2">
            <button
              onClick={handleClearChat}
              className="p-2 rounded-full bg-gray-200 dark:bg-gray-700 hover:bg-gray-300 dark:hover:bg-gray-600 transition"
              aria-label="Clear chat"
            >
              <TrashIcon className="w-5 h-5" />
            </button>
          </div>
        </header>

        {/* Chat Messages */}
        <ul
          ref={chatContainerRef}
          className="flex-1 overflow-y-auto p-4 space-y-4 scrollbar-thin scrollbar-thumb-gray-400 dark:scrollbar-thumb-gray-600"
          aria-live="polite"
        >
          <AnimatePresence>
            {messages.map((msg, index) => (
              <motion.li
                key={`${msg.timestamp ?? index}-${msg.content}`}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -20 }}
                transition={{ duration: 0.3 }}
                className={`flex ${msg.role === "user" ? "justify-end" : "justify-start"}`}
              >
                <div
                  className={`px-4 py-2 rounded-lg max-w-[80%] shadow-md ${
                    msg.role === "user"
                      ? "bg-blue-500 text-white"
                      : "bg-gray-200 dark:bg-gray-700 text-gray-900 dark:text-gray-200"
                  } hover:shadow-lg transition-shadow`}
                >
                  {msg.role === "model" ? renderMarkdown(msg.content) : msg.content}
                  {msg.timestamp && (
                    <span className="block text-xs text-gray-400 mt-1">{msg.timestamp}</span>
                  )}
                </div>
              </motion.li>
            ))}
            {loading && (
              <motion.li
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                className="flex justify-start"
              >
                <div className="px-4 py-2 rounded-lg max-w-[80%] bg-gray-200 dark:bg-gray-700 shadow-md">
                  <div className="flex space-x-2">
                    <div className="w-3 h-3 rounded-full bg-blue-500 animate-pulse"></div>
                    <div className="w-3 h-3 rounded-full bg-blue-500 animate-pulse" style={{ animationDelay: "0.2s" }}></div>
                    <div className="w-3 h-3 rounded-full bg-blue-500 animate-pulse" style={{ animationDelay: "0.4s" }}></div>
                  </div>
                </div>
              </motion.li>
            )}
          </AnimatePresence>
        </ul>

        {/* Input Form */}
        <form
          onSubmit={handleSend}
          className="flex items-center gap-3 p-4 border-t border-gray-300 dark:border-gray-700 bg-white dark:bg-gray-800"
        >
          <input
            type="text"
            placeholder="Type a message..."
            value={input}
            onChange={(e) => setInput(e.target.value)}
            disabled={loading}
            className="flex-1 px-4 py-2 rounded-full border border-gray-300 dark:border-gray-600 bg-gray-100 dark:bg-gray-700 text-gray-900 dark:text-white placeholder-gray-500 dark:placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-blue-500 disabled:opacity-50"
            aria-label="Type a message"
          />
          <button
            type="submit"
            disabled={loading || !input.trim()}
            className="p-2 rounded-full bg-blue-500 hover:bg-blue-600 text-white transition disabled:opacity-50 disabled:cursor-not-allowed"
            aria-label="Send message"
          >
            <SendIcon className="w-5 h-5 -rotate-45" />
          </button>
        </form>
      </section>
    </div>
  );
}