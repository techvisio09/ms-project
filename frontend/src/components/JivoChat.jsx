import React, { useState, useRef, useEffect } from "react";
import { MessageCircle, X, Send, Phone } from "lucide-react";
import { COMPANY } from "../data/company";

const API = process.env.REACT_APP_BACKEND_URL;

const getSessionId = () => {
  let id = localStorage.getItem("ucode_chat_session");
  if (!id) {
    id = (crypto.randomUUID && crypto.randomUUID()) || `s-${Date.now()}-${Math.random().toString(36).slice(2)}`;
    localStorage.setItem("ucode_chat_session", id);
  }
  return id;
};

const TypingDots = () => (
  <span className="inline-flex gap-1 items-center py-1">
    {[0, 1, 2].map((i) => (
      <span key={i} className="w-1.5 h-1.5 bg-slate-400 rounded-full animate-bounce" style={{ animationDelay: `${i * 0.15}s` }} />
    ))}
  </span>
);

// Reads the SSE token stream from /api/chat and calls onText with the
// accumulated, display-safe text (the [LEAD] capture marker is hidden).
const streamChat = async (sessionId, message, onText) => {
  const res = await fetch(`${API}/api/chat`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ session_id: sessionId, message }),
  });
  if (!res.ok || !res.body) throw new Error("bad response");

  const reader = res.body.getReader();
  const dec = new TextDecoder();
  let buf = "";
  let full = "";
  while (true) {
    const { done, value } = await reader.read();
    if (done) break;
    buf += dec.decode(value, { stream: true });
    const parts = buf.split("\n\n");
    buf = parts.pop();
    for (const part of parts) {
      if (!part.startsWith("data: ")) continue;
      let data;
      try { data = JSON.parse(part.slice(6)); } catch { continue; }
      if (!data.t) continue;
      full += data.t;
      const markerAt = full.indexOf("[LEAD]");
      const visible = markerAt === -1 ? full : full.slice(0, markerAt);
      onText(visible.trimStart());
    }
  }
};

const JivoChat = () => {
  const [open, setOpen] = useState(false);
  const [input, setInput] = useState("");
  const [busy, setBusy] = useState(false);
  const [messages, setMessages] = useState([
    { from: "agent", text: "Hi there! 👋 I'm Max, your AI sales assistant. How can I help you today?" },
  ]);
  const bottomRef = useRef(null);
  const sessionId = useRef(getSessionId());

  useEffect(() => {
    if (open) bottomRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages, open]);

  const send = async (e) => {
    e.preventDefault();
    const text = input.trim();
    if (!text || busy) return;
    setInput("");
    setBusy(true);
    setMessages((m) => [...m, { from: "user", text }, { from: "agent", text: "", typing: true }]);

    const setLastAgentText = (value) =>
      setMessages((m) => {
        const c = [...m];
        c[c.length - 1] = { from: "agent", text: value };
        return c;
      });

    try {
      await streamChat(sessionId.current, text, setLastAgentText);
      // finalize: replace with fallback if nothing arrived
      setMessages((m) => {
        const c = [...m];
        const last = c[c.length - 1];
        if (last.from === "agent" && !last.text) {
          c[c.length - 1] = { from: "agent", text: `Please call us toll-free at ${COMPANY.phone} (Mon–Fri 9 AM–6 PM EST) and a sales expert will help you.` };
        }
        return c;
      });
    } catch {
      setLastAgentText(`Sorry, I couldn't connect just now. Please call us toll-free at ${COMPANY.phone} (Mon–Fri 9 AM–6 PM EST), or try again in a moment.`);
    } finally {
      setBusy(false);
    }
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
              <div className="text-[11px] opacity-90 flex items-center gap-1"><span className="w-2 h-2 bg-emerald-400 rounded-full" />Max · AI Sales Assistant</div>
            </div>
            <button onClick={() => setOpen(false)} data-testid="chat-close-btn"><X className="w-4 h-4" /></button>
          </div>

          <div className="p-3 bg-slate-50 h-60 overflow-y-auto space-y-2 text-sm" data-testid="chat-messages">
            {messages.map((m, i) => (
              <div key={i} className={`flex ${m.from === "user" ? "justify-end" : "justify-start"}`}>
                <div className={`max-w-[85%] p-2.5 rounded-lg shadow-sm leading-snug whitespace-pre-wrap ${m.from === "user" ? "bg-blue-600 text-white" : "bg-white text-slate-700"}`}>
                  {m.text || <TypingDots />}
                </div>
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
            <button type="submit" disabled={busy} className="w-9 h-9 shrink-0 rounded-lg bg-blue-600 hover:bg-blue-700 disabled:opacity-50 text-white flex items-center justify-center transition" data-testid="chat-send-btn" aria-label="Send message">
              <Send className="w-4 h-4" />
            </button>
          </form>
        </div>
      )}
    </div>
  );
};

export default JivoChat;
