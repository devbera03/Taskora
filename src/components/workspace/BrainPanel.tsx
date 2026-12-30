'use client';

import { useEffect, useRef, useState, type FormEvent } from 'react';
import { CornerDownLeft, Send, Sparkles, X } from 'lucide-react';
import { BRAIN_SUGGESTIONS, buildBrainReply } from '@/lib/insights';
import type { Task } from '@/lib/task-utils';

interface BrainMessage {
  id: string;
  role: 'user' | 'assistant';
  text: string;
}

const WELCOME: BrainMessage = {
  id: 'brain-welcome',
  role: 'assistant',
  text: "Hi! I'm Brain — your Taskora assistant. Ask me about your tasks, deadlines, or what to focus on next.",
};

export function BrainPanel({
  tasks,
  onClose,
}: {
  tasks: Task[];
  onClose: () => void;
}) {
  const [messages, setMessages] = useState<BrainMessage[]>([WELCOME]);
  const [input, setInput] = useState('');
  const counter = useRef(0);
  const endRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    endRef.current?.scrollIntoView({ block: 'end' });
  }, [messages]);

  const ask = (raw: string) => {
    const question = raw.trim();
    if (!question) return;
    counter.current += 1;
    const reply = buildBrainReply(question, tasks);
    setMessages((current) => [
      ...current,
      { id: `brain-user-${counter.current}`, role: 'user', text: question },
      { id: `brain-reply-${counter.current}`, role: 'assistant', text: reply },
    ]);
    setInput('');
  };

  const handleSubmit = (event: FormEvent) => {
    event.preventDefault();
    ask(input);
  };

  return (
    <section
      aria-label="Taskora Brain"
      className="flex h-full min-h-0 flex-col overflow-hidden rounded-[20px] border border-line bg-white shadow-[0_24px_60px_-28px_rgba(32,32,32,0.35)] xl:shadow-[0_1px_2px_rgba(16,24,40,0.03)]"
    >
      <header className="flex shrink-0 items-center justify-between gap-2 border-b border-line px-4 py-3.5">
        <div className="flex min-w-0 items-center gap-2.5">
          <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-xl bg-[radial-gradient(circle_at_30%_20%,#fa24ce_0%,#7b68ee_55%,#5f48ea_100%)] text-white shadow-[0_0_18px_rgba(123,104,238,0.4)]">
            <Sparkles className="h-4 w-4" aria-hidden="true" />
          </span>
          <div className="min-w-0">
            <h2 className="truncate text-[14px] font-bold tracking-[-0.01em] text-ink">
              Brain
            </h2>
            <p className="text-[11px] text-faint">Workspace assistant</p>
          </div>
        </div>
        <button
          type="button"
          onClick={onClose}
          aria-label="Close Brain"
          className="inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-lg text-muted-ink transition hover:bg-cloud hover:text-ink focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand/40"
        >
          <X className="h-4 w-4" aria-hidden="true" />
        </button>
      </header>

      <div className="min-h-0 flex-1 space-y-4 overflow-y-auto px-4 py-4">
        {messages.map((message) =>
          message.role === 'user' ? (
            <div key={message.id} className="flex justify-end">
              <p className="max-w-[86%] rounded-2xl rounded-br-md bg-ink px-3.5 py-2.5 text-[13px] font-medium leading-relaxed text-white">
                {message.text}
              </p>
            </div>
          ) : (
            <div key={message.id} className="flex items-start gap-2.5">
              <span className="mt-0.5 flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-[#f0edff] text-brand-deep">
                <Sparkles className="h-3.5 w-3.5" aria-hidden="true" />
              </span>
              <div className="min-w-0 max-w-[88%] rounded-2xl rounded-tl-md border border-[#e8e3ff] bg-[#f7f5ff] px-3.5 py-2.5">
                <p className="whitespace-pre-line text-[13px] leading-relaxed text-[#2d2755]">
                  {message.text}
                </p>
              </div>
            </div>
          )
        )}
        <div ref={endRef} />
      </div>

      <div className="shrink-0 border-t border-line px-3 pb-3 pt-2.5">
        <div className="flex flex-wrap gap-1.5 pb-2.5" aria-label="Suggested questions">
          {BRAIN_SUGGESTIONS.map((suggestion) => (
            <button
              key={suggestion}
              type="button"
              onClick={() => ask(suggestion)}
              className="rounded-full border border-line bg-white px-2.5 py-1.5 text-[11px] font-semibold text-muted-ink transition hover:border-brand/40 hover:bg-brand-soft hover:text-brand-deep focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand/40"
            >
              {suggestion}
            </button>
          ))}
        </div>
        <form onSubmit={handleSubmit}>
          <div className="flex items-center gap-2 rounded-xl border border-line bg-white py-1 pl-3.5 pr-1 transition focus-within:border-brand/50 focus-within:ring-2 focus-within:ring-brand/15">
            <label htmlFor="brain-question" className="sr-only">
              Ask Brain
            </label>
            <input
              id="brain-question"
              value={input}
              onChange={(event) => setInput(event.target.value)}
              placeholder="Ask Brain anything..."
              autoComplete="off"
              className="min-w-0 flex-1 bg-transparent py-1.5 text-[13px] text-ink outline-none placeholder:text-faint"
            />
            <button
              type="submit"
              disabled={!input.trim()}
              aria-label="Send message to Brain"
              className="inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-brand text-white transition hover:bg-brand-dark disabled:pointer-events-none disabled:opacity-40 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand/40 focus-visible:ring-offset-2"
            >
              <Send className="h-3.5 w-3.5" aria-hidden="true" />
            </button>
          </div>
          <p className="mt-1.5 flex items-center gap-1 text-[10.5px] text-faint">
            <CornerDownLeft className="h-3 w-3" aria-hidden="true" />
            Answers are generated locally from the tasks in this workspace.
          </p>
        </form>
      </div>
    </section>
  );
}
