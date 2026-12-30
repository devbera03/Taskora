'use client';

import { useEffect, useRef, useState, type FormEvent } from 'react';
import { Hash, Send, X } from 'lucide-react';
import { Avatar } from './ui';

interface ChatMessage {
  id: string;
  author: string;
  text: string;
  time: string;
  mine?: boolean;
}

const INITIAL_MESSAGES: ChatMessage[] = [
  {
    id: 'seed-1',
    author: 'Maya Chen',
    text: 'Hero preview is looking sharp — ready to ship it.',
    time: '9:02',
  },
  {
    id: 'seed-2',
    author: 'Alex Morgan',
    text: 'Landing copy is ready for review. I linked the notes to the launch task.',
    time: '9:08',
  },
  {
    id: 'seed-3',
    author: 'Priya Shah',
    text: 'Sharing the launch checklist shortly. Anything blocking the release?',
    time: '9:14',
  },
];

export function ChatPanel({ onClose }: { onClose: () => void }) {
  const [messages, setMessages] = useState<ChatMessage[]>(INITIAL_MESSAGES);
  const [draft, setDraft] = useState('');
  const counter = useRef(0);
  const endRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    endRef.current?.scrollIntoView({ block: 'end' });
  }, [messages]);

  const handleSubmit = (event: FormEvent) => {
    event.preventDefault();
    const text = draft.trim();
    if (!text) return;
    counter.current += 1;
    setMessages((current) => [
      ...current,
      {
        id: `sent-${counter.current}`,
        author: 'Dev Bera',
        text,
        time: new Date().toLocaleTimeString([], {
          hour: 'numeric',
          minute: '2-digit',
        }),
        mine: true,
      },
    ]);
    setDraft('');
  };

  return (
    <section
      aria-label="Team chat"
      className="flex h-full min-h-0 flex-col overflow-hidden rounded-[20px] border border-line bg-white shadow-[0_24px_60px_-28px_rgba(32,32,32,0.35)] xl:shadow-[0_1px_2px_rgba(16,24,40,0.03)]"
    >
      <header className="flex shrink-0 items-center justify-between gap-2 border-b border-line px-4 py-3.5">
        <div className="flex min-w-0 items-center gap-2.5">
          <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-xl bg-[#6647f0] text-white shadow-sm">
            <Hash className="h-4 w-4" aria-hidden="true" />
          </span>
          <div className="min-w-0">
            <h2 className="truncate text-[14px] font-bold tracking-[-0.01em] text-ink">
              launch-plan
            </h2>
            <p className="text-[11px] text-faint">Team channel · 4 members</p>
          </div>
        </div>
        <button
          type="button"
          onClick={onClose}
          aria-label="Close chat"
          className="inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-lg text-muted-ink transition hover:bg-cloud hover:text-ink focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand/40"
        >
          <X className="h-4 w-4" aria-hidden="true" />
        </button>
      </header>

      <div className="min-h-0 flex-1 space-y-4 overflow-y-auto px-4 py-4">
        <div className="flex items-center gap-2 text-[11px] text-faint">
          <span className="h-px flex-1 bg-line" aria-hidden="true" />
          Today
          <span className="h-px flex-1 bg-line" aria-hidden="true" />
        </div>
        {messages.map((message) => (
          <div
            key={message.id}
            className={`flex items-start gap-2.5 ${message.mine ? 'flex-row-reverse' : ''}`}
          >
            <Avatar name={message.author} size="md" className={message.mine ? 'ring-[#f7f7f8]' : ''} />
            <div className={`min-w-0 max-w-[82%] ${message.mine ? 'text-right' : ''}`}>
              <p className="flex flex-wrap items-baseline gap-x-2 text-[11px] text-faint">
                <span
                  className={`text-[11.5px] font-bold text-ink ${message.mine ? 'order-2' : ''}`}
                >
                  {message.mine ? 'You' : message.author}
                </span>
                <span className={message.mine ? 'order-1' : ''}>{message.time}</span>
              </p>
              <p
                className={`mt-1 inline-block whitespace-pre-wrap break-words rounded-2xl px-3 py-2 text-left text-[13px] leading-relaxed ${
                  message.mine
                    ? 'rounded-tr-md bg-[#f0edff] text-[#33257f]'
                    : 'rounded-tl-md bg-cloud text-body'
                }`}
              >
                {message.text}
              </p>
            </div>
          </div>
        ))}
        <div ref={endRef} />
      </div>

      <form onSubmit={handleSubmit} className="shrink-0 border-t border-line p-3">
        <div className="flex items-center gap-2 rounded-xl border border-line bg-white py-1 pl-3.5 pr-1 transition focus-within:border-brand/50 focus-within:ring-2 focus-within:ring-brand/15">
          <label htmlFor="chat-message" className="sr-only">
            Message launch-plan
          </label>
          <input
            id="chat-message"
            value={draft}
            onChange={(event) => setDraft(event.target.value)}
            placeholder="Message #launch-plan"
            autoComplete="off"
            className="min-w-0 flex-1 bg-transparent py-1.5 text-[13px] text-ink outline-none placeholder:text-faint"
          />
          <button
            type="submit"
            disabled={!draft.trim()}
            aria-label="Send message"
            className="inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-brand text-white transition hover:bg-brand-dark disabled:pointer-events-none disabled:opacity-40 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand/40 focus-visible:ring-offset-2"
          >
            <Send className="h-3.5 w-3.5" aria-hidden="true" />
          </button>
        </div>
      </form>
    </section>
  );
}
