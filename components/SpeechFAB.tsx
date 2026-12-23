"use client";

import { Ear, Square, Volume1, Volume2, VolumeX } from "lucide-react";
import { useSpeechMode } from "@/components/SpeechProvider";
import { voiceLabel } from "@/lib/speech";
import { SHOW_CHATBOT } from "@/lib/site";

const RATES: { label: string; value: number }[] = [
  { label: "Slow", value: 0.7 },
  { label: "Normal", value: 0.95 },
  { label: "Fast", value: 1.25 },
];

export function SpeechFAB() {
  const {
    supported,
    speechModeOn,
    toggleSpeechMode,
    speaking,
    stop,
    rate,
    setRate,
    voices,
    voiceURI,
    setVoiceURI,
  } = useSpeechMode();

  if (!supported) return null;

  return (
    <div className={`fixed right-5 z-50 flex flex-col items-end gap-3 sm:right-8 ${
        // Sit above the chatbot's bubble when it is shown.
        SHOW_CHATBOT ? "bottom-24" : "bottom-5 sm:bottom-8"
      }`}>
      {speechModeOn && (
        <div className="card-surface animate-fade-in-up flex flex-col gap-2 rounded-2xl p-4 text-sm">
          <p className="flex items-center gap-2 font-medium text-accent-gold">
            <Ear className="h-4 w-4" />
            Speech mode is on
          </p>
          <p className="max-w-[16rem] text-foreground-muted">
            Tap any word card to hear its meaning read aloud.
          </p>
          {voices.length > 1 && (
            <label className="flex max-w-[16rem] flex-col gap-1 pt-1 text-xs text-foreground-muted">
              Voice
              <select
                value={voiceURI ?? ""}
                onChange={(e) => setVoiceURI(e.target.value || null)}
                className="rounded-lg border border-card-border bg-transparent px-2 py-1 text-sm text-foreground"
              >
                {voices.map((v) => (
                  <option key={v.voiceURI} value={v.voiceURI}>
                    {voiceLabel(v)}
                  </option>
                ))}
              </select>
            </label>
          )}
          <div className="flex items-center gap-1.5 pt-1">
            {RATES.map((r) => (
              <button
                key={r.label}
                type="button"
                onClick={() => setRate(r.value)}
                className={`rounded-full border px-2.5 py-1 text-xs transition ${
                  rate === r.value
                    ? "border-accent-gold bg-accent-gold text-white"
                    : "border-card-border text-foreground-muted hover:text-accent-gold"
                }`}
              >
                {r.label}
              </button>
            ))}
            {speaking && (
              <button
                type="button"
                onClick={stop}
                aria-label="Stop reading"
                className="ml-auto flex items-center gap-1 rounded-full border border-accent-wine px-2.5 py-1 text-xs text-accent-wine transition hover:bg-accent-wine hover:text-white"
              >
                <Square className="h-3 w-3" fill="currentColor" />
                Stop
              </button>
            )}
          </div>
        </div>
      )}

      <button
        type="button"
        onClick={toggleSpeechMode}
        aria-pressed={speechModeOn}
        aria-label={speechModeOn ? "Turn off speech mode" : "Turn on speech mode"}
        title={speechModeOn ? "Turn off speech mode" : "Turn on speech mode"}
        className={`flex h-14 w-14 items-center justify-center rounded-full text-white shadow-lg transition hover:scale-105 active:scale-95 ${
          speaking ? "animate-pulse" : ""
        }`}
        style={{ backgroundImage: "var(--gradient-hero)" }}
      >
        {speechModeOn ? (
          speaking ? (
            <Volume2 className="h-6 w-6" />
          ) : (
            <Volume1 className="h-6 w-6" />
          )
        ) : (
          <VolumeX className="h-6 w-6" />
        )}
      </button>
    </div>
  );
}
