"use client";

import {
  useEffect,
  useRef,
  useState,
  type FormEvent,
  type KeyboardEvent,
} from "react";
import { AnimatePresence, motion } from "framer-motion";
import { RotateCcw, Send, Sparkles, X } from "lucide-react";
import ReactMarkdown, { type Components } from "react-markdown";
import remarkGfm from "remark-gfm";

interface ChatMessage {
  id: string;
  role: "user" | "assistant";
  content: string;
}

const MAX_CHARS = 500;

const QUICK_PROMPTS = [
  "Ringkas profil & keahlian Daniar",
  "Ceritakan proyek TanyaDoc & NUSARISK",
  "Pengalaman magang di PT JAI",
] as const;

const MARKDOWN_COMPONENTS: Components = {
  p: ({ children }) => (
    <p className="mb-2 text-[13px] leading-relaxed text-zinc-200 last:mb-0">
      {children}
    </p>
  ),
  h1: ({ children }) => (
    <h3 className="mt-3 mb-1.5 text-[13px] font-semibold text-white first:mt-0">
      {children}
    </h3>
  ),
  h2: ({ children }) => (
    <h3 className="mt-3 mb-1.5 text-[13px] font-semibold text-white first:mt-0">
      {children}
    </h3>
  ),
  h3: ({ children }) => (
    <h3 className="mt-3 mb-1.5 text-[13px] font-semibold text-white first:mt-0">
      {children}
    </h3>
  ),
  h4: ({ children }) => (
    <h4 className="mt-3 mb-1.5 text-[13px] font-semibold text-white first:mt-0">
      {children}
    </h4>
  ),
  ul: ({ children }) => (
    <ul className="my-1.5 list-disc space-y-1 pl-4 text-[13px] leading-relaxed text-zinc-200 marker:text-zinc-500">
      {children}
    </ul>
  ),
  ol: ({ children }) => (
    <ol className="my-1.5 list-decimal space-y-1 pl-4 text-[13px] leading-relaxed text-zinc-200 marker:text-zinc-400">
      {children}
    </ol>
  ),
  li: ({ children }) => <li className="leading-relaxed">{children}</li>,
  strong: ({ children }) => (
    <strong className="font-semibold text-white">{children}</strong>
  ),
  em: ({ children }) => <em className="italic text-zinc-100">{children}</em>,
  a: ({ href, children }) => (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      className="text-zinc-100 underline decoration-white/30 underline-offset-2 transition-colors hover:text-white hover:decoration-white"
    >
      {children}
    </a>
  ),
  pre: ({ children }) => (
    <pre className="chatbot-scrollbar my-2 overflow-x-auto rounded-lg border border-white/10 bg-[#09090B] p-2.5 font-mono text-[12px] leading-relaxed text-zinc-100">
      {children}
    </pre>
  ),
  code: ({ className, children }) => {
    const isBlock = Boolean(className) || String(children).includes("\n");
    if (isBlock) {
      return (
        <code className="font-mono text-[12px] text-zinc-100">{children}</code>
      );
    }
    return (
      <code className="rounded bg-zinc-800/80 px-1.5 py-0.5 font-mono text-[12px] text-zinc-100">
        {children}
      </code>
    );
  },
  table: ({ children }) => (
    <div className="chatbot-scrollbar my-2 overflow-x-auto rounded-lg border border-white/10">
      <table className="w-full border-collapse text-left">{children}</table>
    </div>
  ),
  thead: ({ children }) => (
    <thead className="border-b border-white/10 bg-white/[0.04]">
      {children}
    </thead>
  ),
  th: ({ children }) => (
    <th className="px-2.5 py-1.5 text-[11px] font-semibold whitespace-nowrap text-zinc-100">
      {children}
    </th>
  ),
  td: ({ children }) => (
    <td className="border-t border-white/[0.06] px-2.5 py-1.5 text-[11px] text-zinc-300">
      {children}
    </td>
  ),
  hr: () => <hr className="my-2.5 border-white/10" />,
};

export function PortfolioChatbot() {
  const [open, setOpen] = useState(false);
  const [messages, setMessages] = useState<ChatMessage[]>([]);
  const [input, setInput] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);

  const scrollEndRef = useRef<HTMLDivElement | null>(null);
  const inputRef = useRef<HTMLInputElement | null>(null);

  useEffect(() => {
    if (open) {
      scrollEndRef.current?.scrollIntoView({ behavior: "smooth" });
    }
  }, [messages, isLoading, open]);

  useEffect(() => {
    if (!open) return;
    const timer = window.setTimeout(() => {
      inputRef.current?.focus();
    }, 120);

    function handleEsc(e: globalThis.KeyboardEvent) {
      if (e.key === "Escape") {
        setOpen(false);
      }
    }

    window.addEventListener("keydown", handleEsc);
    return () => {
      window.clearTimeout(timer);
      window.removeEventListener("keydown", handleEsc);
    };
  }, [open]);

  async function sendMessage(rawText: string) {
    const trimmed = rawText.trim();
    if (!trimmed || isLoading) return;

    if (trimmed.length > MAX_CHARS) {
      setErrorMsg(`Maksimal ${MAX_CHARS} karakter per pesan.`);
      return;
    }

    setErrorMsg(null);
    const userMessage: ChatMessage = {
      id: `user-${Date.now()}`,
      role: "user",
      content: trimmed,
    };

    const nextMessages = [...messages, userMessage];
    setMessages(nextMessages);
    setInput("");
    setIsLoading(true);

    try {
      const payload = nextMessages.slice(-6).map((m) => ({
        role: m.role,
        content: m.content,
      }));

      const res = await fetch("/api/chat", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ messages: payload }),
      });

      const data = (await res.json().catch(() => ({}))) as {
        reply?: string;
        error?: string;
      };

      if (!res.ok || !data.reply) {
        throw new Error(
          data.error || "Gagal mendapatkan balasan dari asisten AI."
        );
      }

      setMessages((prev) => [
        ...prev,
        {
          id: `assistant-${Date.now()}`,
          role: "assistant",
          content: data.reply as string,
        },
      ]);
    } catch (err: unknown) {
      const message =
        err instanceof Error
          ? err.message
          : "Terjadi gangguan jaringan. Silakan coba lagi.";
      setErrorMsg(message);
    } finally {
      setIsLoading(false);
    }
  }

  function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    void sendMessage(input);
  }

  function handleKeyDown(e: KeyboardEvent<HTMLInputElement>) {
    if (e.key === "Enter" && !e.shiftKey) {
      e.preventDefault();
      void sendMessage(input);
    }
  }

  function handleReset() {
    if (isLoading) return;
    setMessages([]);
    setErrorMsg(null);
    setInput("");
  }

  return (
    <div className="fixed right-4 bottom-6 z-40 sm:right-6">
      <AnimatePresence>
        {open && (
          <motion.section
            key="portfolio-chatbot-panel"
            aria-label="Panel chat Tanya tentang Daniar"
            initial={{ opacity: 0, scale: 0.95, y: 12 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95, y: 12 }}
            transition={{ duration: 0.2, ease: [0.22, 1, 0.36, 1] }}
            className="mb-3 flex h-[520px] max-h-[calc(100dvh-6.5rem)] w-[380px] max-w-[calc(100vw-2rem)] flex-col overflow-hidden rounded-2xl border border-white/[0.12] bg-[#111113]/95 shadow-2xl backdrop-blur-xl sm:w-[400px]"
          >
            {/* Header */}
            <div className="flex items-center justify-between border-b border-white/[0.08] bg-[#09090B]/80 px-4 py-3">
              <div className="flex items-center gap-2.5">
                <div className="flex h-8 w-8 items-center justify-center rounded-lg border border-white/[0.12] bg-zinc-900 text-[#FAFAFA]">
                  <Sparkles className="h-3.5 w-3.5" aria-hidden="true" />
                </div>
                <div>
                  <h3 className="text-xs font-semibold tracking-[-0.01em] text-[#FAFAFA]">
                    Tanya tentang Daniar
                  </h3>
                  <p className="flex items-center gap-1.5 font-mono text-[10px] text-zinc-400">
                    <span
                      className="h-1.5 w-1.5 rounded-full bg-emerald-400"
                      aria-hidden="true"
                    />
                    AI Portfolio Assistant
                  </p>
                </div>
              </div>

              <div className="flex items-center gap-1">
                {messages.length > 0 && (
                  <button
                    type="button"
                    onClick={handleReset}
                    disabled={isLoading}
                    title="Mulai ulang percakapan"
                    aria-label="Mulai ulang percakapan"
                    className="rounded-lg p-1.5 text-zinc-400 transition-colors hover:bg-white/[0.06] hover:text-[#FAFAFA] disabled:opacity-40"
                  >
                    <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
                  </button>
                )}
                <button
                  type="button"
                  onClick={() => setOpen(false)}
                  aria-label="Tutup panel chat"
                  className="rounded-lg p-1.5 text-zinc-400 transition-colors hover:bg-white/[0.06] hover:text-[#FAFAFA]"
                >
                  <X className="h-4 w-4" aria-hidden="true" />
                </button>
              </div>
            </div>

            {/* Messages Area with Custom Thin Dark Scrollbar */}
            <div className="chatbot-scrollbar flex-1 space-y-3 overflow-y-auto px-4 py-3.5">
              {messages.length === 0 ? (
                <div className="flex h-full flex-col justify-between py-1">
                  <div className="rounded-xl border border-white/[0.08] bg-zinc-900/70 p-3.5">
                    <p className="font-mono text-[10px] uppercase tracking-wider text-zinc-500">
                      Monochrome Editorial Assistant
                    </p>
                    <p className="mt-1.5 text-[13px] leading-relaxed text-zinc-300">
                      Halo! Tanyakan apa saja seputar pengalaman, studi kasus
                      proyek, atau keahlian teknis{" "}
                      <span className="font-medium text-[#FAFAFA]">
                        Daniar Priambodo
                      </span>
                      .
                    </p>
                  </div>

                  <div className="mt-4 space-y-2">
                    <p className="font-mono text-[10px] uppercase tracking-wider text-zinc-500">
                      Pertanyaan Cepat
                    </p>
                    <div className="flex flex-col gap-1.5">
                      {QUICK_PROMPTS.map((prompt) => (
                        <button
                          key={prompt}
                          type="button"
                          onClick={() => void sendMessage(prompt)}
                          disabled={isLoading}
                          className="group flex items-center justify-between rounded-xl border border-white/[0.08] bg-[#09090B] px-3.5 py-2.5 text-left text-[12.5px] text-zinc-300 transition-colors hover:border-white/[0.18] hover:bg-zinc-900 hover:text-[#FAFAFA] disabled:opacity-50"
                        >
                          <span>{prompt}</span>
                          <span
                            aria-hidden="true"
                            className="ml-2 font-mono text-[11px] text-zinc-500 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:text-zinc-300"
                          >
                            →
                          </span>
                        </button>
                      ))}
                    </div>
                  </div>
                </div>
              ) : (
                <div className="space-y-3">
                  {messages.map((msg) => (
                    <div
                      key={msg.id}
                      className={`flex ${
                        msg.role === "user" ? "justify-end" : "justify-start"
                      }`}
                    >
                      {msg.role === "user" ? (
                        <div className="max-w-[85%] rounded-2xl rounded-br-sm bg-[#FAFAFA] px-3.5 py-2.5 text-[13px] leading-relaxed text-[#09090B]">
                          <p className="whitespace-pre-wrap">{msg.content}</p>
                        </div>
                      ) : (
                        <div className="max-w-[90%] overflow-hidden rounded-2xl rounded-tl-sm border border-white/[0.08] bg-zinc-900/90 px-3.5 py-3 text-zinc-200">
                          <ReactMarkdown
                            remarkPlugins={[remarkGfm]}
                            components={MARKDOWN_COMPONENTS}
                          >
                            {msg.content}
                          </ReactMarkdown>
                        </div>
                      )}
                    </div>
                  ))}

                  {/* Typing Dots Indicator */}
                  {isLoading && (
                    <div className="flex justify-start">
                      <div
                        aria-label="Asisten sedang mengetik"
                        className="inline-flex items-center gap-1.5 rounded-2xl rounded-tl-sm border border-white/[0.08] bg-zinc-900/90 px-3.5 py-3"
                      >
                        {[0, 1, 2].map((dot) => (
                          <motion.span
                            key={dot}
                            className="h-1.5 w-1.5 rounded-full bg-zinc-400"
                            animate={{ opacity: [0.3, 1, 0.3], y: [0, -2, 0] }}
                            transition={{
                              duration: 0.9,
                              repeat: Infinity,
                              delay: dot * 0.16,
                              ease: "easeInOut",
                            }}
                          />
                        ))}
                      </div>
                    </div>
                  )}
                </div>
              )}

              {errorMsg && (
                <div className="rounded-xl border border-red-500/25 bg-red-500/10 px-3 py-2 text-[11px] text-red-300">
                  {errorMsg}
                </div>
              )}

              <div ref={scrollEndRef} />
            </div>

            {/* Input Form */}
            <form
              onSubmit={handleSubmit}
              className="border-t border-white/[0.08] bg-[#09090B]/90 p-3"
            >
              <div className="flex items-center gap-2 rounded-xl border border-white/[0.1] bg-[#111113] px-3 py-1.5 focus-within:border-white/[0.24]">
                <input
                  ref={inputRef}
                  type="text"
                  value={input}
                  onChange={(e) => setInput(e.target.value)}
                  onKeyDown={handleKeyDown}
                  maxLength={MAX_CHARS}
                  disabled={isLoading}
                  placeholder="Tanya seputar proyek atau skill..."
                  aria-label="Ketik pertanyaan tentang Daniar"
                  className="w-full bg-transparent py-1 text-[13px] text-[#FAFAFA] placeholder:text-zinc-500 focus:outline-none disabled:opacity-50"
                />
                <button
                  type="submit"
                  disabled={isLoading || !input.trim()}
                  aria-label="Kirim pesan"
                  className="flex h-7 w-7 shrink-0 items-center justify-center rounded-lg bg-[#FAFAFA] text-[#09090B] transition-colors hover:bg-zinc-200 disabled:bg-zinc-800 disabled:text-zinc-500"
                >
                  <Send className="h-3.5 w-3.5" aria-hidden="true" />
                </button>
              </div>
              <div className="mt-1.5 flex items-center justify-between px-1 font-mono text-[10px] text-zinc-500">
                <span>Hanya menjawab seputar Daniar</span>
                <span>
                  {input.length}/{MAX_CHARS}
                </span>
              </div>
            </form>
          </motion.section>
        )}
      </AnimatePresence>

      {/* Floating Trigger Button */}
      <div className="flex justify-end">
        <motion.button
          type="button"
          onClick={() => setOpen((prev) => !prev)}
          whileHover={{ scale: 1.02 }}
          whileTap={{ scale: 0.97 }}
          aria-expanded={open}
          aria-label={
            open
              ? "Tutup asisten Tanya tentang Daniar"
              : "Buka asisten Tanya tentang Daniar"
          }
          className="inline-flex items-center gap-2.5 rounded-full border border-white/15 bg-zinc-900 px-4 py-3 text-xs font-medium text-white shadow-xl transition-colors hover:bg-zinc-800"
        >
          {open ? (
            <>
              <X className="h-4 w-4 text-zinc-300" aria-hidden="true" />
              <span>Tutup Chat</span>
            </>
          ) : (
            <>
              <Sparkles className="h-4 w-4 text-zinc-200" aria-hidden="true" />
              <span>Tanya tentang Daniar</span>
            </>
          )}
        </motion.button>
      </div>
    </div>
  );
}
