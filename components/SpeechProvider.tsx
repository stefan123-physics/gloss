"use client";

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useRef,
  useState,
} from "react";

interface SpeechContextValue {
  supported: boolean;
  speechModeOn: boolean;
  toggleSpeechMode: () => void;
  speaking: boolean;
  speakingId: string | null;
  rate: number;
  setRate: (rate: number) => void;
  speak: (id: string, text: string) => void;
  stop: () => void;
}

const SpeechContext = createContext<SpeechContextValue | null>(null);

export function SpeechProvider({ children }: { children: React.ReactNode }) {
  const [supported, setSupported] = useState(false);
  const [speechModeOn, setSpeechModeOn] = useState(false);
  const [speaking, setSpeaking] = useState(false);
  const [speakingId, setSpeakingId] = useState<string | null>(null);
  const [rate, setRate] = useState(0.95);
  const utteranceRef = useRef<SpeechSynthesisUtterance | null>(null);

  useEffect(() => {
    // eslint-disable-next-line react-hooks/set-state-in-effect -- feature detection needs the client environment
    setSupported(typeof window !== "undefined" && "speechSynthesis" in window);
  }, []);

  const stop = useCallback(() => {
    if (typeof window === "undefined") return;
    window.speechSynthesis.cancel();
    setSpeaking(false);
    setSpeakingId(null);
  }, []);

  const speak = useCallback(
    (id: string, text: string) => {
      if (!supported) return;
      window.speechSynthesis.cancel();
      const utterance = new SpeechSynthesisUtterance(text);
      utterance.rate = rate;
      utterance.pitch = 1;
      utterance.lang = "en-US";

      const voices = window.speechSynthesis.getVoices();
      const englishVoice =
        voices.find((v) => v.lang === "en-US") ??
        voices.find((v) => v.lang?.startsWith("en"));
      if (englishVoice) utterance.voice = englishVoice;

      utterance.onstart = () => {
        setSpeaking(true);
        setSpeakingId(id);
      };
      utterance.onend = () => {
        setSpeaking(false);
        setSpeakingId(null);
      };
      utterance.onerror = () => {
        setSpeaking(false);
        setSpeakingId(null);
      };
      utteranceRef.current = utterance;
      window.speechSynthesis.speak(utterance);
    },
    [rate, supported]
  );

  const toggleSpeechMode = useCallback(() => {
    setSpeechModeOn((prev) => {
      if (prev) stop();
      return !prev;
    });
  }, [stop]);

  useEffect(() => {
    return () => {
      if (typeof window !== "undefined" && "speechSynthesis" in window) {
        window.speechSynthesis.cancel();
      }
    };
  }, []);

  const value = useMemo(
    () => ({
      supported,
      speechModeOn,
      toggleSpeechMode,
      speaking,
      speakingId,
      rate,
      setRate,
      speak,
      stop,
    }),
    [supported, speechModeOn, toggleSpeechMode, speaking, speakingId, rate, speak, stop]
  );

  return <SpeechContext.Provider value={value}>{children}</SpeechContext.Provider>;
}

export function useSpeechMode() {
  const ctx = useContext(SpeechContext);
  if (!ctx) throw new Error("useSpeechMode must be used within a SpeechProvider");
  return ctx;
}
