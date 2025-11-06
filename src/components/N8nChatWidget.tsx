// src/components/N8nChatWidget.tsx
'use client';

import React, { useEffect } from 'react';
import '@n8n/chat/dist/style.css';
import { createChat } from '@n8n/chat';

const N8N_WEBHOOK_URL =
  'https://vallzl.app.n8n.cloud/webhook/6b7147b0-1233-4711-b994-9587e1981929/chat';

const N8nChatWidget: React.FC = () => {
  useEffect(() => {
    if (typeof window !== 'undefined' && N8N_WEBHOOK_URL) {
      createChat({
        webhookUrl: N8N_WEBHOOK_URL,
        target: '#custom-chat', // container ID custom
        title: 'SehatBot 🍎',
        subtitle: 'Teman gizi kamu 24/7',
        theme: {
          primaryColor: '#3B82F6', // biru cerah
          secondaryColor: '#E0F2FE', // biru muda
          textColor: '#1E3A8A', // teks gelap
          backgroundColor: '#FFFFFF',
          bubbleColor: '#3B82F6',
          bubbleTextColor: '#FFFFFF',
          userBubbleColor: '#E0E7FF',
          userBubbleTextColor: '#1E3A8A',
        },
        avatar: {
          bot: '/bot-avatar.png', // path ke gambar bot kamu
          user: '/user-avatar.png',
        },
        position: 'bottom-right', // bisa: 'bottom-left', 'bottom-right'
        initialMessages: [
          'Hai 👋 Aku **SehatBot**, siap bantu kamu memahami gizi dan stunting!',
          'Mau tanya apa hari ini?'
        ],
        inputPlaceholder: 'Ketik pertanyaanmu di sini...',
        enableStreaming: true,
      });
    }
  }, []);

  return <div id="custom-chat" className="z-50"></div>;
};

export default N8nChatWidget;
