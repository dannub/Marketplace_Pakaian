"use client";

import { useEffect, useRef, useState, type FormEvent } from "react";
import { Bot, MessageCircle, Send, X } from "lucide-react";
import { buildWhatsappLink, supportInquiryMessage } from "@/lib/whatsapp";
import { getBotReply, initialBotReply } from "@/lib/chatbot";

type ChatMessage = {
  id: number;
  role: "bot" | "user";
  text: string;
  quickReplies?: string[];
};

let messageId = 0;
function nextId() {
  messageId += 1;
  return messageId;
}

export function ChatWidget() {
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState<ChatMessage[]>([
    { id: nextId(), role: "bot", text: initialBotReply.text, quickReplies: initialBotReply.quickReplies },
  ]);
  const [input, setInput] = useState("");
  const [isTyping, setIsTyping] = useState(false);
  const scrollRef = useRef<HTMLDivElement>(null);
  const typingTimeout = useRef<ReturnType<typeof setTimeout> | null>(null);

  useEffect(() => {
    scrollRef.current?.scrollTo({ top: scrollRef.current.scrollHeight, behavior: "smooth" });
  }, [messages, isTyping]);

  useEffect(() => {
    return () => {
      if (typingTimeout.current) clearTimeout(typingTimeout.current);
    };
  }, []);

  function sendMessage(text: string) {
    const trimmed = text.trim();
    if (!trimmed) return;
    setMessages((prev) => [...prev, { id: nextId(), role: "user", text: trimmed }]);
    setInput("");
    setIsTyping(true);
    typingTimeout.current = setTimeout(() => {
      const reply = getBotReply(trimmed);
      setMessages((prev) => [
        ...prev,
        { id: nextId(), role: "bot", text: reply.text, quickReplies: reply.quickReplies },
      ]);
      setIsTyping(false);
    }, 550);
  }

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    sendMessage(input);
  }

  return (
    <div className="fixed bottom-6 right-4 z-[95] flex flex-col items-end gap-3 sm:right-6">
      {isOpen && (
        <div className="animate-reveal flex h-[min(560px,70vh)] w-[92vw] max-w-sm flex-col border border-border bg-pure-white">
          <div className="flex items-center gap-3 bg-ink-black px-4 py-3.5 text-pure-white">
            <span className="flex h-9 w-9 shrink-0 items-center justify-center bg-electric-blue">
              <Bot className="h-[18px] w-[18px]" />
            </span>
            <div className="min-w-0">
              <p className="font-heading text-sm font-semibold leading-tight">Asisten MONO Studio</p>
              <p className="flex items-center gap-1.5 text-[11px] text-pure-white/65">
                <span className="h-1.5 w-1.5 shrink-0 rounded-full bg-electric-blue" />
                Online &middot; biasanya balas dalam beberapa menit
              </p>
            </div>
            <button
              type="button"
              aria-label="Tutup chat"
              onClick={() => setIsOpen(false)}
              className="ml-auto flex h-8 w-8 shrink-0 items-center justify-center text-pure-white/70 transition hover:text-pure-white"
            >
              <X className="h-4 w-4" />
            </button>
          </div>

          <div ref={scrollRef} className="flex-1 space-y-3 overflow-y-auto px-4 py-4">
            {messages.map((message) => (
              <div key={message.id} className="flex flex-col gap-2">
                <div
                  className={`max-w-[85%] px-3.5 py-2.5 text-sm leading-relaxed ${
                    message.role === "user"
                      ? "ml-auto bg-ink-black text-pure-white"
                      : "bg-ice-white text-ink-black"
                  }`}
                >
                  {message.text}
                </div>
                {message.role === "bot" && message.quickReplies && message.quickReplies.length > 0 && (
                  <div className="flex flex-wrap gap-2">
                    {message.quickReplies.map((reply) => (
                      <button
                        key={reply}
                        type="button"
                        onClick={() => sendMessage(reply)}
                        className="border border-border-strong px-3 py-1.5 text-xs text-ink-black transition hover:border-ink-black"
                      >
                        {reply}
                      </button>
                    ))}
                  </div>
                )}
              </div>
            ))}
            {isTyping && (
              <div className="flex w-fit items-center gap-1 bg-ice-white px-3.5 py-3">
                <span className="h-1.5 w-1.5 animate-bounce rounded-full bg-ink-black/50 [animation-delay:0ms]" />
                <span className="h-1.5 w-1.5 animate-bounce rounded-full bg-ink-black/50 [animation-delay:120ms]" />
                <span className="h-1.5 w-1.5 animate-bounce rounded-full bg-ink-black/50 [animation-delay:240ms]" />
              </div>
            )}
          </div>

          <a
            href={buildWhatsappLink(supportInquiryMessage())}
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center justify-between gap-3 border-t border-border bg-ice-white px-4 py-3"
          >
            <span className="text-xs text-muted-strong">Butuh respons cepat dari tim kami?</span>
            <span className="label-tag flex shrink-0 items-center gap-1.5 bg-ink-black px-3 py-2 text-[11px] text-pure-white transition hover:bg-electric-blue">
              Chat di WhatsApp
            </span>
          </a>

          <form onSubmit={handleSubmit} className="flex items-center gap-2 border-t border-border p-3">
            <input
              type="text"
              value={input}
              onChange={(event) => setInput(event.target.value)}
              placeholder="Tulis pertanyaanmu..."
              className="flex-1 border border-border bg-pure-white px-3 py-2.5 text-sm outline-none placeholder:text-muted"
            />
            <button
              type="submit"
              aria-label="Kirim pesan"
              disabled={!input.trim()}
              className="flex h-10 w-10 shrink-0 items-center justify-center bg-ink-black text-pure-white transition hover:bg-electric-blue disabled:opacity-40"
            >
              <Send className="h-4 w-4" />
            </button>
          </form>
        </div>
      )}

      <button
        type="button"
        aria-label={isOpen ? "Tutup live chat" : "Buka live chat"}
        onClick={() => setIsOpen((prev) => !prev)}
        className="flex h-14 w-14 items-center justify-center bg-ink-black text-pure-white transition hover:bg-electric-blue"
      >
        {isOpen ? <X className="h-5 w-5" /> : <MessageCircle className="h-[22px] w-[22px]" />}
      </button>
    </div>
  );
}
