import React, { useState, useEffect, useRef } from "react";
import { MessageSquareCode, Send, X, Sparkles, User, HelpCircle, ArrowRight } from "lucide-react";

interface Message {
  sender: "user" | "bot";
  text: string;
}

interface AIConciergeProps {
  onRequestDemo: () => void;
}

export default function AIConcierge({ onRequestDemo }: AIConciergeProps) {
  const [isOpen, setIsOpen] = useState(false);
  const [isVisible, setIsVisible] = useState(false);
  const [hasNewMessageBadge, setHasNewMessageBadge] = useState(true);
  const [messages, setMessages] = useState<Message[]>([
    {
      sender: "bot",
      text: "Welcome to Zenwebora. I am your concierge. How can I guide your digital product strategy today? We specialize in sub-100ms luxury websites and instant sandbox prototyping."
    }
  ]);
  const [inputValue, setInputValue] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  
  const chatEndRef = useRef<HTMLDivElement>(null);

  // Trigger bubble availability based on page telemetry: 5 seconds OR 30% scroll
  useEffect(() => {
    const timer = setTimeout(() => {
      setIsVisible(true);
    }, 5000);

    const handleScroll = () => {
      const scrolled = window.scrollY;
      const totalHeight = document.documentElement.scrollHeight - window.innerHeight;
      if (totalHeight > 0 && scrolled / totalHeight >= 0.30) {
        setIsVisible(true);
      }
    };

    window.addEventListener("scroll", handleScroll);
    return () => {
      clearTimeout(timer);
      window.removeEventListener("scroll", handleScroll);
    };
  }, []);

  // Soft auto-scroll helper
  useEffect(() => {
    if (chatEndRef.current) {
      chatEndRef.current.scrollIntoView({ behavior: "smooth" });
    }
  }, [messages, isLoading, isOpen]);

  const toggleChat = () => {
    setIsOpen(!isOpen);
    if (!isOpen) {
      setHasNewMessageBadge(false);
    }
  };

  const handleSend = async (customText?: string) => {
    const textToSend = customText || inputValue;
    if (!textToSend.trim()) return;

    const userMessage: Message = { sender: "user", text: textToSend };
    
    // Optimistically push user bubble
    setMessages((prev) => [...prev, userMessage]);
    setInputValue("");
    setIsLoading(true);

    try {
      const response = await fetch("/api/concierge/chat", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ messages: [...messages, userMessage] })
      });

      const data = await response.json();
      if (data.success && data.reply) {
        setMessages((prev) => [...prev, { sender: "bot", text: data.reply }]);
      } else {
        setMessages((prev) => [
          ...prev,
          {
            sender: "bot",
            text: "Pardon me, but my direct connection is calibrating. However, I can confirm we are open for launch partnerships! Direct inquiries can go to zenwebora@gmail.com."
          }
        ]);
      }
    } catch (err) {
      setMessages((prev) => [
        ...prev,
        {
          sender: "bot",
          text: "We encountered minor network friction. Rest assured, our live compiled sandbox code is fully stable. Let's start your journey directly!"
        }
      ]);
    } finally {
      setIsLoading(false);
    }
  };

  const samplePrompts = [
    { label: "Explain Founding Partnership", text: "What is your Founding Client Launch Partnership?" },
    { label: "Our Quality Guarantee", text: "What is the Zenwebora Quality Guarantee?" },
    { label: "How to start a sandbox?", text: "How can I request a free 48-hour live sandbox site?" }
  ];

  if (!isVisible) return null;

  return (
    <div id="ai-concierge-root" className="fixed bottom-6 right-6 z-50 font-sans">
      {/* Floating Entry Bubble */}
      {!isOpen && (
        <button
          onClick={toggleChat}
          id="concierge-trigger-bubble"
          className="relative group flex items-center gap-2.5 bg-stone-900 hover:bg-stone-850 text-white p-3.5 md:p-4 rounded-full shadow-[0_12px_30px_-5px_rgba(28,25,23,0.25)] hover:shadow-[0_16px_35px_-4px_rgba(28,25,23,0.35)] transition-all duration-300 transform hover:scale-105 active:scale-95 cursor-pointer"
          aria-label="Open AI Concierge guide"
        >
          {/* Pulsing indicator */}
          <span className="absolute top-1 right-1 w-2.5 h-2.5 rounded-full bg-stone-500 border border-white animate-pulse" />
          
          <MessageSquareCode className="w-5 h-5 text-white" />
          
          <span className="text-[10px] uppercase font-mono font-bold tracking-widest hidden md:inline-block pl-1 pr-2">
            AI Concierge
          </span>

          {hasNewMessageBadge && (
            <span className="absolute -top-1.5 -left-1.5 flex h-5 w-5 items-center justify-center rounded-full bg-stone-900 border border-stone-200 text-[9px] font-mono font-bold text-white shadow-xs">
              1
            </span>
          )}
        </button>
      )}

      {/* Floating Dialog Core Window */}
      {isOpen && (
        <div
          id="concierge-dialog-window"
          className="w-[340px] md:w-[380px] h-[525px] bg-white border border-stone-200 rounded-3xl shadow-[0_20px_50px_rgba(28,25,23,0.12)] flex flex-col overflow-hidden animate-fade-in relative"
        >
          {/* Header context styling with fine lines */}
          <div className="bg-stone-50 border-b border-stone-200 px-5 py-4 flex items-center justify-between">
            <div className="flex items-center gap-2.5">
              <div className="w-8 h-8 rounded-full bg-stone-900 flex items-center justify-center text-white">
                <MessageSquareCode className="w-4 h-4 text-white" />
              </div>
              <div className="text-left">
                <h4 className="text-xs font-bold text-stone-900 uppercase tracking-widest font-mono">
                  Concierge
                </h4>
                <div className="flex items-center gap-1.5 mt-0.5">
                  <span className="w-1.5 h-1.5 rounded-full bg-stone-400 animate-pulse" />
                  <span className="text-[9px] text-stone-450 font-mono uppercase font-bold tracking-wider">
                    Telemetry Stream Ready
                  </span>
                </div>
              </div>
            </div>
            
            <button
              onClick={toggleChat}
              className="p-1.5 rounded-lg text-stone-400 hover:text-stone-900 hover:bg-stone-100 transition-colors cursor-pointer"
              aria-label="Minimize Concierge dialogues"
            >
              <X className="w-4 h-4" />
            </button>
          </div>

          {/* Interactive Dialogue scrolling panel contents */}
          <div className="flex-1 overflow-y-auto p-5 space-y-4 bg-stone-50/20">
            {messages.map((msg, index) => {
              const isUser = msg.sender === "user";
              return (
                <div
                  key={index}
                  className={`flex items-start gap-2.5 leading-normal text-xs ${
                    isUser ? "flex-row-reverse" : "flex-row"
                  }`}
                >
                  {/* Sender icon markers */}
                  <div
                    className={`w-6 h-6 rounded-full flex items-center justify-center shrink-0 ${
                      isUser
                        ? "bg-stone-200 text-stone-700"
                        : "bg-stone-900 text-white"
                    }`}
                  >
                    {isUser ? (
                      <User className="w-3.5 h-3.5" />
                    ) : (
                      <Sparkles className="w-3.5 h-3.5 text-white" />
                    )}
                  </div>

                  {/* Speech bubble frame container */}
                  <div
                    className={`p-3 max-w-[78%] rounded-2xl text-[11px] leading-relaxed relative ${
                      isUser
                        ? "bg-stone-900 text-white rounded-tr-none text-left font-sans"
                        : "bg-white text-stone-800 border border-stone-200/80 rounded-tl-none text-left shadow-xs font-sans"
                    }`}
                  >
                    {msg.text}
                  </div>
                </div>
              );
            })}

            {/* Simulated Live Loading Telemetry */}
            {isLoading && (
              <div className="flex items-start gap-2.5">
                <div className="w-6 h-6 rounded-full bg-stone-900 flex items-center justify-center text-white">
                  <Sparkles className="w-3.5 h-3.5 text-white animate-spin" />
                </div>
                <div className="p-3 bg-white border border-stone-200/80 rounded-2xl rounded-tl-none shadow-xs text-stone-400 flex items-center gap-1.5">
                  <span className="w-1.5 h-1.5 rounded-full bg-stone-300 animate-bounce" />
                  <span className="w-1.5 h-1.5 rounded-full bg-stone-300 animate-bounce delay-100" />
                  <span className="w-1.5 h-1.5 rounded-full bg-stone-300 animate-bounce delay-200" />
                </div>
              </div>
            )}
            
            <div ref={chatEndRef} />
          </div>

          {/* Quick interactive conversion chips overlay */}
          {messages.length < 5 && (
            <div className="px-5 py-2.5 bg-stone-50 border-t border-stone-100 flex flex-wrap gap-1.5 justify-start">
              {samplePrompts.map((p, idx) => (
                <button
                  key={idx}
                  onClick={() => handleSend(p.text)}
                  className="px-2.5 py-1 text-[9px] font-mono tracking-widest uppercase font-bold text-stone-600 hover:text-stone-900 bg-white border border-stone-200 hover:border-stone-300 rounded-full transition-all cursor-pointer text-left shrink-0 max-w-full truncate shadow-3xs"
                >
                  // {p.label}
                </button>
              ))}
            </div>
          )}

          {/* Footer Text Message Entry Field Area */}
          <div className="p-3 bg-white border-t border-stone-200 flex flex-col gap-2">
            <div className="flex items-center gap-2">
              <input
                type="text"
                placeholder="Ask our AI Concierge..."
                className="flex-1 bg-stone-50 focus:bg-white border border-stone-200 focus:border-stone-900 rounded-xl px-3.5 py-2.5 text-xs text-stone-900 focus:outline-none transition-all placeholder:text-stone-400"
                value={inputValue}
                onChange={(e) => setInputValue(e.target.value)}
                onKeyDown={(e) => {
                  if (e.key === "Enter" && !isLoading) handleSend();
                }}
                disabled={isLoading}
              />
              <button
                onClick={() => handleSend()}
                disabled={!inputValue.trim() || isLoading}
                className="p-2.5 rounded-xl bg-stone-900 hover:bg-stone-850 text-white disabled:bg-stone-100 disabled:text-stone-350 transition-colors cursor-pointer shrink-0 shadow-xs"
              >
                <Send className="w-3.5 h-3.5" />
              </button>
            </div>

            {/* Direct lead activation triggers */}
            <button
              onClick={() => {
                setIsOpen(false);
                onRequestDemo();
              }}
              className="w-full flex items-center justify-between px-3 py-1.5 bg-stone-50 hover:bg-stone-100 rounded-lg text-[9px] uppercase font-mono font-bold tracking-widest text-stone-700 transition"
            >
              <span className="flex items-center gap-1.5">
                <Sparkles className="w-3 h-3 text-stone-700" />
                Activate Bespoke Live Sandbox
              </span>
              <ArrowRight className="w-2.5 h-2.5 text-stone-500" />
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
