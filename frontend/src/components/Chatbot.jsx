
import React, { useState, useEffect, useRef } from "react";
import {
  MessageCircle,
  X,
  Send,
  Bot,
  Sparkles,
  Trash2,
} from "lucide-react";

import API from "../services/api";
import ReactMarkdown from "react-markdown";
import remarkGfm from "remark-gfm";

const Chatbot = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [message, setMessage] = useState("");
  const [loading, setLoading] = useState(false);
  const [historyLoading, setHistoryLoading] = useState(true);

  const [messages, setMessages] = useState([
    {
      role: "bot",
      text: "Hi! 👋 Welcome to **HireSprint AI Assistant**.\n\nI can help you with job searching, applications, interview preparation, resumes, and career guidance.\n\nWhat would you like help with today?",
    },
  ]);

  const messagesEndRef = useRef(null);

  // Automatically scroll to the latest message
  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({
      behavior: "smooth",
    });
  }, [messages, loading, isOpen]);

  // Load previous chat history from MongoDB
  useEffect(() => {
     if (!isOpen) return;
    const fetchChatHistory = async () => {
      try{
          const response = await API.get("/chat-history");
          const savedMessages = response.data.messages || [];

          if(savedMessages.length > 0){
            const formattedMessages = savedMessages.map((msg) => ({
              role: msg.role === "assistant" ? "bot" : "user",
              text: msg.content,
            }));
            setMessages(formattedMessages);
          }
      }
      catch(error){
        console.error("Chat History Error:", error);
      }
      finally{
        setHistoryLoading(false);
      }
    };
    fetchChatHistory();
  }, [isOpen]);

  // Send message to backend
  const sendMessage = async (e) => {
    e.preventDefault();

    const userMessage = message.trim();

    if (!userMessage || loading || historyLoading) return;

    setMessages((prev) => [
      ...prev,
      {
        role: "user",
        text: userMessage,
      },
    ]);

    setMessage("");
    setLoading(true);

    try {
      const response = await API.post("/chatbot", {
        message: userMessage,
      });

      setMessages((prev) => [
        ...prev,
        {
          role: "bot",
          text: response.data.reply,
        },
      ]);
    } catch (error) {
      console.error("Chatbot Error:", error);

      setMessages((prev) => [
        ...prev,
        {
          role: "bot",
          text: "Sorry! Something went wrong. Please try again later.",
        },
      ]);
    } finally {
      setLoading(false);
    }
  };

  // Clear chat messages
  
const clearChat = async () => {
  try {
    await API.delete("/chat-history");

    setMessages([
      {
        role: "bot",
        text: "Hi! 👋 Welcome to **HireSprint AI Assistant**.\n\nHow can I help you today?",
      },
    ]);
  } catch (error) {
    console.error("Clear Chat Error:", error);
    alert("Unable to clear chat history. Please try again.");
  }
};


  return (
    <div className="fixed bottom-5 right-5 z-50">

      {/* Chat Window */}
      {isOpen && (
<div className="mb-1 flex h-[460px] w-[calc(100vw-40px)] max-w-[380px] flex-col overflow-hidden rounded-2xl border border-gray-200 bg-white shadow-2xl sm:w-[380px]">
          {/* Header */}
     
<div className="relative z-10 flex h-[75px] min-h-[75px] w-full shrink-0 items-center justify-between bg-gradient-to-r from-blue-700 to-indigo-600 px-4 text-white">
            <div className="flex items-center gap-3">
              <div className="flex h-11 w-11 items-center justify-center rounded-full bg-white/20">
                <Bot size={25} />
              </div>

              <div>
                <h2 className="font-bold">
                  HireSprint AI
                </h2>

                <p className="flex items-center gap-1 text-xs text-blue-100">
                  <span className="h-2 w-2 rounded-full bg-green-400"></span>
                  Your Career Assistant
                </p>
              </div>
            </div>

            <div className="flex items-center gap-3">
              <button
                onClick={clearChat}
                title="Clear chat"
                className="rounded-lg p-2 hover:bg-white/20"
              >
                <Trash2 size={19} />
              </button>

              <button
                onClick={() => setIsOpen(false)}
                title="Close chatbot"
                className="rounded-lg p-2 hover:bg-white/20"
              >
                <X size={22} />
              </button>
            </div>
          </div>

          {/* Chat Messages */}
<div className="min-h-0 flex-1 space-y-4 overflow-y-auto bg-slate-50 p-4">
              {messages.map((msg, index) => (
              <div
                key={index}
                className={`flex items-start gap-2 ${
                  msg.role === "user"
                    ? "justify-end"
                    : "justify-start"
                }`}
              >

                {/* Bot Icon */}
                {msg.role === "bot" && (
                  <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-blue-100 text-blue-700">
                    <Bot size={18} />
                  </div>
                )}

                {/* Message Bubble */}
                <div
                  className={`max-w-[85%] rounded-2xl px-4 py-3 text-sm leading-6 ${
                    msg.role === "user"
                      ? "rounded-br-sm bg-blue-600 text-white"
                      : "rounded-bl-sm border border-gray-100 bg-white text-gray-800 shadow-sm"
                  }`}
                >
                  {msg.role === "bot" ? (
                    <ReactMarkdown
                      remarkPlugins={[remarkGfm]}
                      components={{
                        h1: ({ children }) => (
                          <h1 className="mb-2 text-lg font-bold">
                            {children}
                          </h1>
                        ),

                        h2: ({ children }) => (
                          <h2 className="mb-2 mt-3 text-base font-bold text-blue-800">
                            {children}
                          </h2>
                        ),

                        h3: ({ children }) => (
                          <h3 className="mb-1 mt-2 font-semibold">
                            {children}
                          </h3>
                        ),

                        p: ({ children }) => (
                          <p className="mb-2 last:mb-0">
                            {children}
                          </p>
                        ),

                        ul: ({ children }) => (
                          <ul className="mb-2 list-disc space-y-1 pl-5">
                            {children}
                          </ul>
                        ),

                        ol: ({ children }) => (
                          <ol className="mb-2 list-decimal space-y-1 pl-5">
                            {children}
                          </ol>
                        ),

                        li: ({ children }) => (
                          <li>{children}</li>
                        ),

                        strong: ({ children }) => (
                          <strong className="font-bold text-gray-900">
                            {children}
                          </strong>
                        ),

                        table: ({ children }) => (
                          <div className="my-3 overflow-x-auto">
                            <table className="w-full border-collapse text-xs">
                              {children}
                            </table>
                          </div>
                        ),

                        th: ({ children }) => (
                          <th className="border border-gray-300 bg-gray-100 p-2 text-left">
                            {children}
                          </th>
                        ),

                        td: ({ children }) => (
                          <td className="border border-gray-300 p-2">
                            {children}
                          </td>
                        ),

                        a: ({ href, children }) => (
                          <a
                            href={href}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="text-blue-600 underline"
                          >
                            {children}
                          </a>
                        ),

                        code: ({ children }) => (
                          <code className="rounded bg-gray-100 px-1 py-0.5 text-xs text-pink-600">
                            {children}
                          </code>
                        ),

                        pre: ({ children }) => (
                          <pre className="my-2 overflow-x-auto rounded-lg bg-gray-900 p-3 text-xs text-white">
                            {children}
                          </pre>
                        ),
                      }}
                    >
                      {msg.text}
                    </ReactMarkdown>
                  ) : (
                    <p className="whitespace-pre-wrap">
                      {msg.text}
                    </p>
                  )}
                </div>

              </div>
            ))}

            {/* Typing Indicator */}
            {loading && (
              <div className="flex items-center gap-2">

                <div className="flex h-8 w-8 items-center justify-center rounded-full bg-blue-100 text-blue-700">
                  <Bot size={18} />
                </div>

                <div className="rounded-xl bg-white px-4 py-3 text-sm text-gray-500 shadow-sm">
                  <span className="animate-pulse">
                    HireSprint AI is typing...
                  </span>
                </div>
              </div>
            )}

            <div ref={messagesEndRef} />
          </div>

          {/* Input Area */}
          <form
            onSubmit={sendMessage}
            className="flex items-center gap-2 border-t border-gray-200 bg-white p-3"
          >
            <input
              type="text"
              value={message}
              onChange={(e) => setMessage(e.target.value)}
              placeholder="Ask me anything..."
              disabled={loading || historyLoading}
              className="min-w-0 flex-1 rounded-xl border border-gray-200 bg-gray-50 px-4 py-3 text-sm outline-none transition focus:border-blue-500 focus:bg-white"
            />

            <button
              type="submit"
              disabled={loading || historyLoading || !message.trim()}
              className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-blue-600 text-white transition hover:bg-blue-700 disabled:cursor-not-allowed disabled:opacity-50"
            >
              <Send size={19} />
            </button>
          </form>

          {/* Footer */}
          <div className="bg-white pb-2 text-center text-xs text-gray-400">
            Powered by HireSprint AI
          </div>
        </div>
      )}

      {/* Floating Chat Button */}
      <button
        onClick={() => setIsOpen(!isOpen)}
        title="Chat with HireSprint AI"
        className="ml-auto flex h-14 w-14 items-center justify-center rounded-full bg-gradient-to-r from-blue-600 to-indigo-600 text-white shadow-xl transition hover:scale-105 hover:shadow-2xl"
      >
        {isOpen ? (
          <X size={26} />
        ) : (
          <div className="relative">
            <MessageCircle size={27} />
            <Sparkles
              size={13}
              className="absolute -right-2 -top-2 text-yellow-300"
            />
          </div>
        )}
      </button>
    </div>
  );
};

export default Chatbot;
