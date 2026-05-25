import React, { useState, useEffect, useRef } from "react";
import { useApp } from "../context/AppContext";
import { ChatMessage } from "../types";
import { Send, Sparkles, AlertCircle, Database, Server, RefreshCw, Layers } from "lucide-react";

export default function ChatWorkspace() {
  const { reports, activeReport } = useApp();
  const [messages, setMessages] = useState<ChatMessage[]>([]);
  const [inputText, setInputText] = useState("");
  const [sending, setSending] = useState(false);
  const [selectedReportContextId, setSelectedReportContextId] = useState<string>("");
  const listEndRef = useRef<HTMLDivElement>(null);

  // Initialize with system greetings on load
  useEffect(() => {
    if (messages.length === 0) {
      setMessages([
        {
          id: "sys_greet",
          sender: "ai",
          content: "### Welcome to EAOT Architecture Intelligence Workspace\n\nI am your **Enterprise Architecture Co-Pilot**, pre-trained on modern TOGAF ADM, microservice patterns, and Zero-Trust industrial safety standards.\n\n*How can I assist your transformation efforts today?*",
          timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
        }
      ]);
    }
  }, []);

  // Set selected report context automatically if one is opened
  useEffect(() => {
    if (activeReport) {
      setSelectedReportContextId(activeReport.id);
      setMessages((prev) => [
        ...prev,
        {
          id: "sys_ctx_" + Math.random().toString(36).substring(2, 7),
          sender: "ai",
          content: `🔄 **Context Loaded Activated:**\nI have loaded your generated blueprint assessment **"${activeReport.title}"** as active context. \n\nYou can now ask specific optimization questions like *"How do I remediate the first gap"* or *"Outline the microservice broker API schema for Phase 1"*!`,
          timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
        }
      ]);
    }
  }, [activeReport]);

  const activeContextReport = reports.find((r) => r.id === selectedReportContextId) || null;

  useEffect(() => {
    listEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages]);

  const handleSend = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!inputText.trim() || sending) return;

    const userMsg: ChatMessage = {
      id: "msg_user_" + Math.random().toString(36).substring(2, 7),
      sender: "user",
      content: inputText,
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
    };

    setMessages((prev) => [...prev, userMsg]);
    setInputText("");
    setSending(true);

    try {
      const response = await fetch("/api/chat-intelligence", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          messages: [...messages, userMsg],
          contextReport: activeContextReport
        })
      });

      if (!response.ok) {
        throw new Error("Chat engine returned a non-200 callback.");
      }

      const raw = await response.json();
      
      setMessages((prev) => [
        ...prev,
        {
          id: "msg_ai_" + Math.random().toString(36).substring(2, 7),
          sender: "ai",
          content: raw.content || "Cognitive layers response empty.",
          timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
        }
      ]);
    } catch (err: any) {
      setMessages((prev) => [
        ...prev,
        {
          id: "msg_err_" + Math.random().toString(36).substring(2, 7),
          sender: "ai",
          content: "⚠️ **System Communication Error occurred:**\nFailed to establish model query loop securely. Verify your enterprise configurations or secrets context.",
          timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
        }
      ]);
    } finally {
      setSending(false);
    }
  };

  return (
    <div className="flex flex-col h-[650px] bg-slate-900/30 rounded-2xl border border-slate-800 backdrop-blur-xl relative overflow-hidden select-none">
      
      {/* Top action context bar selector */}
      <div className="p-4 bg-slate-950/60 border-b border-slate-800/80 flex flex-col md:flex-row md:items-center justify-between gap-3 text-xs font-mono">
        <span className="flex items-center gap-1.5 text-cyan-400 font-bold uppercase">
          <Sparkles className="w-4 h-4 text-cyan-400 shrink-0" />
          EAOT Cognitive Chat Workspace
        </span>

        {reports.length > 0 && (
          <div className="flex items-center gap-2">
            <Layers className="w-3.5 h-3.5 text-slate-500 shrink-0" />
            <select
              title="Active Assessment Context Selector"
              className="bg-slate-900 border border-slate-800 focus:border-cyan-500/40 rounded px-2.5 py-1 text-[11px] text-slate-300 outline-none max-w-56 cursor-pointer"
              value={selectedReportContextId}
              onChange={(e) => setSelectedReportContextId(e.target.value)}
            >
              <option value="">-- Chat without Blueprint Context --</option>
              {reports.map((r) => (
                <option key={r.id} value={r.id}>
                  Context: {r.title}
                </option>
              ))}
            </select>
          </div>
        )}
      </div>

      {activeContextReport && (
        <div className="bg-cyan-950/15 border-b border-cyan-500/10 p-2.5 px-4 text-[11px] font-mono text-cyan-400 flex items-center justify-between select-all">
          <span className="truncate">Loaded context: <strong>{activeContextReport.title}</strong></span>
          <span className="text-slate-500">Maturity: {activeContextReport.score}%</span>
        </div>
      )}

      {/* Messages scrolling container */}
      <div className="flex-1 overflow-y-auto p-4 space-y-4">
        {messages.map((m) => (
          <div
            key={m.id}
            className={`flex flex-col max-w-[85%] ${m.sender === "user" ? "ml-auto items-end" : "items-start"}`}
          >
            <div
              className={`p-3.5 rounded-2xl border text-sm leading-relaxed whitespace-pre-wrap font-sans select-all ${
                m.sender === "user"
                  ? "bg-gradient-to-tr from-cyan-500 to-blue-600 text-slate-950 font-medium border-cyan-400/20 rounded-tr-none shadow"
                  : "bg-slate-950/80 text-slate-200 border-slate-850 rounded-tl-none shadow"
              }`}
            >
              {/* Parse headers/lists neatly for layout readability */}
              {m.content.split("\n\n").map((chunk, idx) => {
                if (chunk.startsWith("### ")) {
                  return <h3 key={idx} className="font-sans font-bold text-white text-base mt-2 mb-1.5">{chunk.replace("### ", "")}</h3>;
                }
                if (chunk.startsWith("*") || chunk.startsWith("-")) {
                  return (
                    <ul key={idx} className="list-disc list-inside pl-1 space-y-1 mb-2">
                      {chunk.split("\n").map((li, liIdx) => (
                        <li key={liIdx}>{li.replace(/^[\s*-]+/, "")}</li>
                      ))}
                    </ul>
                  );
                }
                return <p key={idx} className="mb-2 leading-relaxed">{chunk}</p>;
              })}
            </div>
            <span className="text-[9px] font-mono text-slate-500 mt-1 mr-1">{m.timestamp}</span>
          </div>
        ))}
        {sending && (
          <div className="flex items-center gap-2 text-xs font-mono text-cyan-400 animate-pulse bg-slate-950/40 border border-slate-850 p-2.5 px-4 rounded-xl max-w-xs">
            <RefreshCw className="w-3.5 h-3.5 animate-spin" />
            AI Co-Pilot is reasoning...
          </div>
        )}
        <div ref={listEndRef} />
      </div>

      {/* Input controls form */}
      <form onSubmit={handleSend} className="p-4 bg-slate-950/60 border-t border-slate-800/80 flex gap-2">
        <input
          type="text"
          maxLength={1000}
          required
          disabled={sending}
          className="flex-1 bg-slate-900 border border-slate-800 focus:border-cyan-500/50 rounded-xl px-4 text-xs text-white placeholder-slate-500 outline-none transition-all font-sans"
          placeholder={sending ? "Model thinking..." : "Ask your enterprise strategy co-pilot regarding TOGAF guidelines, IoT brokers..."}
          value={inputText}
          onChange={(e) => setInputText(e.target.value)}
        />
        <button
          type="submit"
          disabled={sending || !inputText.trim()}
          className="px-4 bg-cyan-500 hover:bg-cyan-400 text-slate-950 rounded-xl flex items-center justify-center p-3 animate-pulse cursor-pointer disabled:opacity-30 disabled:animate-none active:scale-[0.98] transition-all"
        >
          <Send className="w-4 h-4" />
        </button>
      </form>

    </div>
  );
}
