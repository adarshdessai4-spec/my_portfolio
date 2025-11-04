import React, { useMemo, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Bot, MessageCircle, Send, User, X, Loader2, Sparkles, ArrowRight } from 'lucide-react';

type ChatRole = 'assistant' | 'user';

type ReferenceLink = {
  label: string;
  href: string;
};

type ChatMessage = {
  role: ChatRole;
  content: string;
  references?: ReferenceLink[];
  suggestions?: string[];
};

type ConciergeResponse = {
  ok: boolean;
  reply?: string;
  references?: ReferenceLink[];
  suggestions?: string[];
  error?: string;
};

const QUICK_REPLIES: { label: string; prompt: string }[] = [
  { label: 'RAG blueprint', prompt: 'Give me a RAG architecture overview.' },
  { label: 'Guardrails', prompt: 'How do you guardrail GenAI systems?' },
  { label: 'Observability', prompt: 'What’s your approach to observability?' },
  { label: 'OCR automation', prompt: 'How do you scope OCR automation?' },
  { label: 'Background', prompt: 'Summarize your AI architecture background.' },
];

const INITIAL_MESSAGE: ChatMessage = {
  role: 'assistant',
  content:
    "Hi, I'm your AI concierge. Ask about enterprise RAG, guardrailed agents, OCR automation, delivery playbooks, or anything else on this page.",
  suggestions: QUICK_REPLIES.map((item) => item.prompt).slice(0, 3),
};

export default function ConciergeChat() {
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState<ChatMessage[]>([INITIAL_MESSAGE]);
  const [input, setInput] = useState('');
  const [isThinking, setIsThinking] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const placeholder = useMemo(
    () =>
      isThinking
        ? 'Composing a response...'
        : 'Ask about RAG, guardrails, timelines, tooling...',
    [isThinking],
  );

  const scrollToHref = (href: string) => {
    if (href.startsWith('#')) {
      const element = document.querySelector<HTMLElement>(href);
      if (element) {
        element.scrollIntoView({ behavior: 'smooth', block: 'start' });
        return;
      }
    }
    window.open(href, '_blank', 'noopener,noreferrer');
  };

  const appendAssistantMessage = (message: Partial<ConciergeResponse>) => {
    const assistantMessage: ChatMessage = {
      role: 'assistant',
      content:
        message.reply ??
        "Something went wrong while drafting a reply, but here's a quick recap of what I can help with: guardrails, RAG, OCR automation, and delivery ops.",
      references: message.references ?? [],
      suggestions: message.suggestions ?? QUICK_REPLIES.map((item) => item.prompt).slice(0, 3),
    };
    setMessages((prev) => [...prev, assistantMessage]);
  };

  const sendToConcierge = async (prompt: string) => {
    setIsThinking(true);
    setError(null);

    const nextMessages = [...messages, { role: 'user' as const, content: prompt }];
    setMessages(nextMessages);
    setInput('');

    try {
      const response = await fetch('/api/concierge', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          messages: nextMessages.map(({ role, content }) => ({ role, content })),
        }),
      });

      const data: ConciergeResponse = await response.json();
      if (!response.ok || !data.ok) {
        setError(data.error ?? 'Unexpected error from concierge.');
        appendAssistantMessage({});
      } else {
        appendAssistantMessage(data);
      }
    } catch (requestError) {
      console.error('Concierge error', requestError);
      setError('Network issue. Showing cached overview instead.');
      appendAssistantMessage({});
    } finally {
      setIsThinking(false);
    }
  };

  const handleSend = () => {
    const trimmed = input.trim();
    if (!trimmed || isThinking) return;
    sendToConcierge(trimmed);
  };

  const handleQuickReply = (prompt: string) => {
    if (isThinking) return;
    sendToConcierge(prompt);
  };

  const handleKeyDown: React.KeyboardEventHandler<HTMLInputElement> = (event) => {
    if (event.key === 'Enter' && !event.shiftKey) {
      event.preventDefault();
      handleSend();
    }
  };

  return (
    <div className="fixed bottom-6 right-6 z-50 flex flex-col items-end gap-3 text-slate-100">
      <AnimatePresence>
        {isOpen && (
          <motion.div
            key="chat-panel"
            initial={{ opacity: 0, scale: 0.95, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.9, y: 15 }}
            transition={{ duration: 0.18 }}
            className="flex w-80 flex-col overflow-hidden rounded-2xl border border-white/10 bg-slate-950/90 shadow-2xl backdrop-blur-lg"
          >
            <div className="flex items-center justify-between bg-gradient-to-r from-sky-500/20 to-orange-500/20 px-4 py-3">
              <div className="flex items-center gap-2 text-sm font-semibold">
                <div className="rounded-full bg-sky-500/20 p-1.5">
                  <Bot className="h-4 w-4 text-sky-300" />
                </div>
                AI Concierge
              </div>
              <button
                type="button"
                onClick={() => setIsOpen(false)}
                className="rounded-lg p-1 text-slate-400 transition hover:bg-white/10 hover:text-white"
                aria-label="Close concierge chat"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            <div className="flex max-h-80 flex-col gap-3 overflow-y-auto px-4 py-4">
              {messages.map((message, index) => (
                <div key={`${message.role}-${index}`} className="flex flex-col gap-2">
                  <div
                    className={`flex items-start gap-2 text-sm ${
                      message.role === 'assistant' ? 'text-slate-200' : 'text-white'
                    }`}
                  >
                    <div
                      className={`rounded-lg border border-white/10 p-1.5 ${
                        message.role === 'assistant' ? 'bg-sky-500/10' : 'bg-orange-500/10'
                      }`}
                    >
                      {message.role === 'assistant' ? (
                        <Bot className="h-3.5 w-3.5 text-sky-400" />
                      ) : (
                        <User className="h-3.5 w-3.5 text-orange-400" />
                      )}
                    </div>
                    <div className="flex-1 space-y-1">
                      {message.content.split('\n').map((line, lineIndex) => (
                        <p key={lineIndex} className="leading-relaxed">
                          {line}
                        </p>
                      ))}
                    </div>
                  </div>

                  {message.references && message.references.length > 0 && (
                    <div className="flex flex-wrap gap-2 pl-9">
                      {message.references.map((reference) => (
                        <button
                          key={`${reference.label}-${reference.href}`}
                          type="button"
                          onClick={() => scrollToHref(reference.href)}
                          className="inline-flex items-center gap-1 rounded-lg border border-white/10 bg-white/[0.05] px-2 py-1 text-xs text-slate-300 transition hover:border-sky-500/40 hover:bg-sky-500/10 hover:text-white"
                        >
                          <ArrowRight className="h-3 w-3" />
                          {reference.label}
                        </button>
                      ))}
                    </div>
                  )}

                  {message.suggestions && message.suggestions.length > 0 && (
                    <div className="flex flex-wrap gap-2 pl-9">
                      {message.suggestions.slice(0, 3).map((suggestion) => (
                        <button
                          key={`${index}-${suggestion}`}
                          type="button"
                          onClick={() => handleQuickReply(suggestion)}
                          className="rounded-full border border-white/10 px-3 py-1 text-xs text-slate-300 transition hover:border-orange-500/40 hover:bg-orange-500/10 hover:text-white"
                        >
                          {suggestion}
                        </button>
                      ))}
                    </div>
                  )}
                </div>
              ))}

              {isThinking && (
                <div className="flex items-center gap-2 text-sm text-slate-400">
                  <Loader2 className="h-3.5 w-3.5 animate-spin text-sky-400" />
                  Composing a response…
                </div>
              )}
            </div>

            {error && (
              <div className="border-t border-white/10 bg-orange-500/10 px-4 py-2 text-xs text-orange-200">
                {error}
              </div>
            )}

            <div className="border-t border-white/10 bg-slate-900/60 px-4 py-3">
              <div className="flex items-center gap-2 rounded-xl border border-white/10 bg-slate-950/80 px-3 py-2">
                <input
                  type="text"
                  value={input}
                  onChange={(event) => setInput(event.target.value)}
                  onKeyDown={handleKeyDown}
                  placeholder={placeholder}
                  className="flex-1 bg-transparent text-sm text-slate-100 placeholder:text-slate-500 focus:outline-none"
                  aria-label="Message concierge"
                />
                <button
                  type="button"
                  onClick={handleSend}
                  disabled={isThinking}
                  className="rounded-lg bg-gradient-to-r from-sky-500 to-orange-500 p-1.5 text-white transition hover:opacity-90 disabled:cursor-not-allowed disabled:opacity-70"
                >
                  <Send className="h-4 w-4" />
                </button>
              </div>
            </div>

            <div className="border-t border-white/10 bg-slate-950/70 px-4 py-3">
              <div className="flex flex-wrap gap-2">
                {QUICK_REPLIES.map((item) => (
                  <button
                    key={item.prompt}
                    type="button"
                    onClick={() => handleQuickReply(item.prompt)}
                    disabled={isThinking}
                    className="rounded-full border border-white/10 px-3 py-1 text-xs text-slate-300 transition hover:border-sky-500/40 hover:bg-sky-500/10 hover:text-white disabled:opacity-60"
                  >
                    {item.label}
                  </button>
                ))}
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      <motion.button
        type="button"
        onClick={() => setIsOpen((prev) => !prev)}
        whileHover={{ scale: 1.05 }}
        whileTap={{ scale: 0.98 }}
        className="flex items-center gap-2 rounded-full bg-gradient-to-r from-sky-500 to-orange-500 px-4 py-2 text-sm font-semibold shadow-lg shadow-orange-900/40"
      >
        {isOpen ? (
          <>
            <X className="h-4 w-4" />
            Close concierge
          </>
        ) : (
          <>
            <Sparkles className="h-4 w-4" />
            Ask the AI concierge
          </>
        )}
      </motion.button>
    </div>
  );
}
