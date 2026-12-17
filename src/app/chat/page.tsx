import type { Metadata } from 'next';
import { ChatLayout } from '@/components/chat/chat-layout';

export const metadata: Metadata = {
  title: 'Chat · Lexiva Intelligence Space',
  description: 'Chat with configured AI providers in the Lexiva workspace.',
};

export default function ChatPage() {
  return <ChatLayout />;
}