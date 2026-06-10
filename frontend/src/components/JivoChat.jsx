import React, { useState } from "react";
import { MessageCircle, X } from "lucide-react";

const JivoChat = () => {
  const [open, setOpen] = useState(false);
  return (
    <>
      <div className="fixed bottom-5 right-5 z-40 flex items-center gap-2">
        {!open && (
          <button onClick={() => setOpen(true)} className="flex items-center gap-2 bg-white shadow-xl rounded-full pl-2 pr-4 py-2 border border-slate-200 hover:shadow-2xl transition">
            <span className="w-9 h-9 rounded-full bg-emerald-500 text-white flex items-center justify-center relative">
              <MessageCircle className="w-4 h-4" />
              <span className="absolute top-0 right-0 w-2.5 h-2.5 rounded-full bg-emerald-400 border-2 border-white animate-pulse" />
            </span>
            <span className="text-sm font-semibold text-slate-900">Chat with us, we're online!</span>
          </button>
        )}
        {open && (
          <div className="w-80 bg-white rounded-2xl shadow-2xl border border-slate-200 overflow-hidden">
            <div className="bg-blue-600 text-white p-4 flex items-center justify-between">
              <div>
                <div className="font-semibold">UCODE SOFTTECH Support</div>
                <div className="text-[11px] opacity-90 flex items-center gap-1"><span className="w-2 h-2 bg-emerald-400 rounded-full" />Online now</div>
              </div>
              <button onClick={() => setOpen(false)}><X className="w-4 h-4" /></button>
            </div>
            <div className="p-4 bg-slate-50 h-48 text-sm text-slate-600">
              <div className="bg-white p-3 rounded-lg shadow-sm">Hi there! 👋 How can we help you today?</div>
            </div>
            <div className="p-3 border-t border-slate-200">
              <input className="w-full px-3 py-2 border border-slate-200 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-blue-500" placeholder="Type a message..." />
            </div>
          </div>
        )}
      </div>
    </>
  );
};

export default JivoChat;
