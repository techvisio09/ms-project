import React, { useState, useRef, useEffect } from "react";
import { MessageCircle, X, Send, Phone } from "lucide-react";
import { COMPANY } from "../data/company";

const JivoChat = () => {
  const [open, setOpen] = useState(false);
  const [input, setInput] = useState("");
  const [messages, setMessages] = useState([
    { from: "agent", text: "Hi there! 👋 How can we help you today?" },
  ]);
  const bottomRef = useRef(null);

  useEffect(() => {
    if (open) bottomRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages, open]);

  const send = (e) => {
    e.preventDefault();
    const text = input.trim();
    if (!text) return;
    setMessages((m) => [...m, { from: "user", text }]);
    setInput("");
    setTimeout(() => {
      setMessages((m) => [
        ...m,
        { from: "agent", text: `Thanks for reaching out! A sales expert will reply shortly. For immediate help, call us at ${COMPANY.phone} (Mon–Fri 9 AM–6 PM EST).` },
      ]);
    }, 900);
  };

  return (
    <div className="fixed bottom-24 right-5 z-40 flex items-center gap-2">
      {!open && (
        <button onClick={() => setOpen(true)} className="flex items-center gap-2 bg-white shadow-xl rounded-full pl-2 pr-4 py-2 border border-slate-200 hover:shadow-2xl transition" data-testid="chat-open-btn">
          <span className="w-9 h-9 rounded-full bg-emerald-500 text-white flex items-center justify-center relative">
            <MessageCircle className="w-4 h-4" />
            <span className="absolute top-0 right-0 w-2.5 h-2.5 rounded-full bg-emerald-400 border-2 border-white animate-pulse" />
          </span>
          <span className="text-sm font-semibold text-slate-900 hidden sm:inline">Chat with us, we're online!</span>
        </button>
      )}
      {open && (
        <div className="w-[320px] sm:w-80 bg-white rounded-2xl shadow-2xl border border-slate-200 overflow-hidden" data-testid="chat-panel">
          <div className="bg-blue-600 text-white p-4 flex items-center justify-between">
            <div>
              <div className="font-semibold">UCODE SOFTTECH Support</div>
              <div className="text-[11px] opacity-90 flex items-center gap-1"><span className="w-2 h-2 bg-emerald-400 rounded-full" />Online now</div>
            </div>
            <button onClick={() => setOpen(false)} data-testid="chat-close-btn"><X className="w-4 h-4" /></button>
          </div>

          <div className="p-3 bg-slate-50 h-60 overflow-y-auto space-y-2 text-sm" data-testid="chat-messages">
            {messages.map((m, i) => (
              <div key={i} className={`flex ${m.from === "user" ? "justify-end" : "justify-start"}`}>
                <div className={`max-w-[85%] p-2.5 rounded-lg shadow-sm leading-snug ${m.from === "user" ? "bg-blue-600 text-white" : "bg-white text-slate-700"}`}>{m.text}</div>
              </div>
            ))}
            <div ref={bottomRef} />
          </div>

          {/* Have a Question? */}
          <div className="px-3 py-2.5 bg-blue-50 border-t border-slate-200 flex items-center gap-2.5" data-testid="chat-question-block">
            <Phone className="w-4 h-4 text-blue-700 shrink-0" />
            <div className="text-[11px] leading-tight text-slate-600">
              <span className="font-semibold text-slate-900">Have a Question?</span> Call Mon–Fri 9 AM–6 PM EST{" "}
              <a href={`tel:${COMPANY.phone}`} className="font-bold text-blue-700">{COMPANY.phone}</a> or chat with a sales expert
            </div>
          </div>

          <form onSubmit={send} className="p-3 border-t border-slate-200 flex gap-2">
            <input
              value={input}
              onChange={(e) => setInput(e.target.value)}
              className="flex-1 px-3 py-2 border border-slate-200 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
              placeholder="Type a message..."
              data-testid="chat-input"
            />
            <button type="submit" className="w-9 h-9 shrink-0 rounded-lg bg-blue-600 hover:bg-blue-700 text-white flex items-center justify-center transition" data-testid="chat-send-btn" aria-label="Send message">
              <Send className="w-4 h-4" />
            </button>
          </form>
        </div>
      )}
    </div>
  );
};

export default JivoChat;
