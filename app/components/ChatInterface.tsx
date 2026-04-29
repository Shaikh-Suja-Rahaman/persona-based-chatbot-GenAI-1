"use client";

import React, { useState, useEffect, useRef } from "react";
import ReactMarkdown from "react-markdown";
import { Send, Bot, User, Loader2 } from "lucide-react";
import { personas, Persona } from "../lib/personas";

type Message = {
  role: "user" | "assistant";
  content: string;
};

const ChatInterface = () => {
  const [activePersonaId, setActivePersonaId] = useState<string>("anshuman");
  const [messages, setMessages] = useState<Message[]>([]);
  const [input, setInput] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  const activePersona: Persona = personas[activePersonaId];

  // Reset messages when persona changes
  useEffect(() => {
    setMessages([
      {
        role: "assistant",
        content: activePersona.greeting,
      },
    ]);
    setInput("");
  }, [activePersonaId]);

  // Scroll to bottom when messages change
  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages, isLoading]);

  const handleSend = async (text: string) => {
    if (!text.trim()) return;

    const newMessages: Message[] = [...messages, { role: "user", content: text }];
    setMessages(newMessages);
    setInput("");
    setIsLoading(true);

    try {
      const response = await fetch("/api/chat", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          messages: newMessages,
          personaId: activePersonaId,
        }),
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.error || "Something went wrong");
      }

      setMessages((prev) => [
        ...prev,
        { role: "assistant", content: data.response },
      ]);
    } catch (error: any) {
      setMessages((prev) => [
        ...prev,
        {
          role: "assistant",
          content: `**Error:** ${error.message}. Please try again later.`,
        },
      ]);
    } finally {
      setIsLoading(false);
    }
  };

  const handleSuggestionClick = (suggestion: string) => {
    handleSend(suggestion);
  };

  // Helper to remove <thinking> blocks for final display
  const cleanResponseText = (text: string) => {
    return text.replace(/<thinking>[\s\S]*?<\/thinking>/g, "").trim();
  };

  return (
    <div className="w-full max-w-4xl bg-white rounded-xl shadow-lg border border-gray-200 flex flex-col h-[85vh] overflow-hidden">
      {/* Persona Switcher Header */}
      <div className="bg-gray-100 border-b border-gray-200">
        <div className="p-4 flex flex-col sm:flex-row items-center justify-between gap-4">
          <div className="text-center sm:text-left">
            <h2 className="text-xl font-bold text-gray-800">
              {activePersona.name}
            </h2>
            <p className="text-sm text-gray-500">{activePersona.title}</p>
          </div>
          <div className="flex gap-2 p-1 bg-gray-200 rounded-lg overflow-x-auto max-w-full">
            {Object.values(personas).map((p) => (
              <button
                key={p.id}
                onClick={() => setActivePersonaId(p.id)}
                className={`px-4 py-2 text-sm font-medium rounded-md whitespace-nowrap transition-colors ${
                  activePersonaId === p.id
                    ? "bg-white text-blue-600 shadow-sm"
                    : "text-gray-600 hover:text-gray-900 hover:bg-gray-50"
                }`}
              >
                {p.name.split(" ")[0]}
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Main Chat Area */}
      <div className="flex-1 overflow-y-auto p-4 sm:p-6 space-y-6 bg-gray-50">
        {messages.map((msg, index) => (
          <div
            key={`msg-${index}-${msg.role}`}
            className={`flex gap-4 ${
              msg.role === "user" ? "flex-row-reverse" : "flex-row"
            }`}
          >
            <div
              className={`w-8 h-8 rounded-full flex items-center justify-center flex-shrink-0 ${
                msg.role === "user"
                  ? "bg-blue-600 text-white"
                  : "bg-emerald-600 text-white"
              }`}
            >
              {msg.role === "user" ? <User size={18} /> : <Bot size={18} />}
            </div>
            <div
              className={`max-w-[80%] rounded-2xl px-5 py-3 ${
                msg.role === "user"
                  ? "bg-blue-600 text-white rounded-tr-sm"
                  : "bg-white border border-gray-200 text-gray-800 rounded-tl-sm shadow-sm"
              }`}
            >
              {msg.role === "assistant" ? (
                <div className="prose prose-sm max-w-none">
                  <ReactMarkdown>{cleanResponseText(msg.content)}</ReactMarkdown>
                </div>
              ) : (
                <p className="text-sm whitespace-pre-wrap leading-relaxed">
                  {msg.content}
                </p>
              )}
            </div>
          </div>
        ))}
        {isLoading && (
          <div className="flex gap-4 flex-row">
            <div className="w-8 h-8 rounded-full bg-emerald-600 text-white flex items-center justify-center">
              <Bot size={18} />
            </div>
            <div className="bg-white border border-gray-200 rounded-2xl rounded-tl-sm px-5 py-4 shadow-sm flex items-center gap-2 text-gray-500">
              <Loader2 className="w-4 h-4 animate-spin text-emerald-600" />
              <span className="text-sm font-medium">Thinking step-by-step...</span>
            </div>
          </div>
        )}
        <div ref={messagesEndRef} />
      </div>

      {/* Bottom Area: Suggestions and Input */}
      <div className="bg-white border-t border-gray-200 p-4">
        {messages.length === 1 && (
          <div className="mb-4">
            <p className="text-xs text-gray-500 mb-2 font-medium uppercase tracking-wider">
              Suggested Questions
            </p>
            <div className="flex flex-wrap gap-2">
              {activePersona.suggestions.map((suggestion, idx) => (
                <button
                  key={idx}
                  onClick={() => handleSuggestionClick(suggestion)}
                  className="text-left bg-blue-50 hover:bg-blue-100 text-blue-700 text-sm py-2 px-4 rounded-full border border-blue-200 transition-colors"
                >
                  {suggestion}
                </button>
              ))}
            </div>
          </div>
        )}

        <form
          onSubmit={(e) => {
            e.preventDefault();
            handleSend(input);
          }}
          className="relative"
        >
          <input
            type="text"
            value={input}
            onChange={(e) => setInput(e.target.value)}
            placeholder={`Message ${activePersona.name}...`}
            disabled={isLoading}
            className="w-full pl-4 pr-12 py-3 rounded-xl border border-gray-300 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent bg-gray-50 focus:bg-white transition-colors disabled:opacity-50 text-gray-900"
          />
          <button
            type="submit"
            disabled={!input.trim() || isLoading}
            className="absolute right-2 top-1/2 -translate-y-1/2 p-2 rounded-lg text-white bg-blue-600 disabled:bg-gray-300 hover:bg-blue-700 transition-colors"
          >
            <Send size={18} />
          </button>
        </form>
        <p className="text-center text-xs text-gray-400 mt-3">
          AI Chatbot persona developed for Scaler Assignment.
        </p>
      </div>
    </div>
  );
};

export default ChatInterface;
