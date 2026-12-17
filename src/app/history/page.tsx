'use client';

import Link from 'next/link';
import { useEffect, useState } from 'react';
import { EmptyState, PageIntro } from '@/components/ui/product-ui';

interface ConversationSummary {
  id: string;
  title: string;
  updated_at: string;
  messages?: Array<{ id: string }>;
}

export default function HistoryPage() {
  const [conversations, setConversations] = useState<ConversationSummary[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    fetch('/api/conversations')
      .then(async (response) => {
        if (response.status === 401) {
          window.location.href = '/login?next=/history';
          return;
        }
        const data = await response.json();
        if (!response.ok) throw new Error(data.error || 'Unable to load conversation history.');
        setConversations(data.conversations ?? []);
      })
      .catch((cause: unknown) => {
        setError(cause instanceof Error ? cause.message : 'Unable to load conversation history.');
      })
      .finally(() => setLoading(false));
  }, []);

  return (
    <main className="mx-auto min-h-[calc(100vh-72px)] w-full max-w-[1180px] px-4 py-10 sm:px-7 sm:py-14">
      <PageIntro
        eyebrow="Your conversations"
        title="A place to pick up the thread."
        description="Revisit account-backed conversations and continue them in the Lexiva chat workspace."
      />

      {loading ? (
        <section className="mt-8 rounded-[22px] border border-[#E8E5EF] bg-white p-10 text-center text-[13px] text-[#85838F]">
          Loading your conversations…
        </section>
      ) : error ? (
        <section className="mt-8 rounded-[22px] border border-red-200 bg-red-50 p-5 text-[13px] text-red-700">
          {error}
        </section>
      ) : conversations.length === 0 ? (
        <section className="mt-8 rounded-[22px] border border-[#E8E5EF] bg-white shadow-[0_12px_42px_rgba(41,38,58,0.04)]">
          <EmptyState
            symbol="↺"
            title="No conversations yet"
            description="Start a chat and your saved conversations will appear here."
          />
        </section>
      ) : (
        <section className="mt-8 overflow-hidden rounded-[22px] border border-[#E8E5EF] bg-white">
          <ul className="divide-y divide-[#EEEAF4]">
            {conversations.map((conversation) => (
              <li key={conversation.id} className="flex items-center justify-between gap-4 px-5 py-4 sm:px-6">
                <div className="min-w-0">
                  <p className="truncate text-[14px] font-semibold text-[#29263A]">{conversation.title}</p>
                  <p className="mt-1 text-[11px] text-[#85838F]">
                    Updated {new Date(conversation.updated_at).toLocaleString()}
                  </p>
                </div>
                <Link
                  href={`/chat?conversation=${encodeURIComponent(conversation.id)}`}
                  className="shrink-0 rounded-full border border-[#D8D3E5] px-4 py-2 text-[12px] font-semibold text-[#29263A] hover:bg-[#F7F5FB]"
                >
                  Open
                </Link>
              </li>
            ))}
          </ul>
        </section>
      )}

      <div className="mt-6 text-center">
        <Link href="/chat" className="inline-flex min-h-11 items-center justify-center rounded-xl bg-[#29263A] px-5 text-[13px] font-semibold text-white hover:bg-[#403B59]">
          Open chat
        </Link>
      </div>
    </main>
  );
}
