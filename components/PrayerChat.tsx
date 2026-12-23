"use client";

import Script from "next/script";
import { useRef } from "react";

const EMBED_CODE = "prayer-chat-bot-GnWOWBJjxYERLxdvNPDhXM8n";
const BASE_URL = "https://prayer-chat.com";

declare global {
  interface Window {
    PrayerChat?: {
      init?: (options: { embedCode: string; apiUrl: string }) => void;
    };
  }
}

const NOTICE_STYLE =
  "padding:12px;background:#fff3cd;border:1px solid #ffc107;border-radius:8px;font-family:sans-serif;font-size:14px;";

export function PrayerChat() {
  const container = useRef<HTMLDivElement>(null);

  const showNotice = (message: string) => {
    if (container.current) {
      container.current.innerHTML = `<p style="${NOTICE_STYLE}">${message}</p>`;
    }
  };

  return (
    <>
      <div
        ref={container}
        id={`prayer-chat-chatbot-${EMBED_CODE}`}
        data-embed-code={EMBED_CODE}
      />
      <Script
        src={`${BASE_URL}/js/chatbot-widget.js`}
        strategy="afterInteractive"
        onLoad={() => {
          if (window.PrayerChat?.init) {
            window.PrayerChat.init({ embedCode: EMBED_CODE, apiUrl: `${BASE_URL}/api` });
          } else {
            showNotice("Chat failed to start. Open console (F12) for details.");
          }
        }}
        onError={() =>
          showNotice("Chat could not load. Check browser console (F12) or Content-Security-Policy.")
        }
      />
    </>
  );
}
