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
import { englishVoices } from "@/lib/speech";

interface SpeechContextValue {
  supported: boolean;
  speechModeOn: boolean;
  toggleSpeechMode: () => void;
  speaking: boolean;
  speakingId: string | null;
  rate: number;
  setRate: (rate: number) => void;
  /** Installed English reading voices, best first (novelty voices left out). */
  voices: SpeechSynthesisVoice[];
  /** The reader's chosen voice, or null for the best one available. */
  voiceURI: string | null;
  setVoiceURI: (uri: string | null) => void;
  /** One passage, or several read one after another. */
  speak: (id: string, text: string | string[]) => void;
  stop: () => void;
}

const SpeechContext = createContext<SpeechContextValue | null>(null);

const RATE_KEY = "beautiful-words:speech-rate";
const VOICE_KEY = "beautiful-words:voice";

function readStored(key: string): string | null {
  try {
    return window.localStorage.getItem(key);
  } catch {
    return null;
  }
}

function writeStored(key: string, value: string | null) {
  try {
    if (value === null) window.localStorage.removeItem(key);
    else window.localStorage.setItem(key, value);
  } catch {
    // storage blocked (private mode); the choice just isn't remembered
  }
}

export function SpeechProvider({ children }: { children: React.ReactNode }) {
  const [supported, setSupported] = useState(false);
  const [speechModeOn, setSpeechModeOn] = useState(false);
  const [speaking, setSpeaking] = useState(false);
  const [speakingId, setSpeakingId] = useState<string | null>(null);
  const [rate, setRateState] = useState(0.95);
  const [voices, setVoices] = useState<SpeechSynthesisVoice[]>([]);
  const [voiceURI, setVoiceURIState] = useState<string | null>(null);
  // Bumped on every speak/stop, so callbacks from a cancelled reading are ignored.
  const runRef = useRef(0);

  useEffect(() => {
    const ok = typeof window !== "undefined" && "speechSynthesis" in window;
    // eslint-disable-next-line react-hooks/set-state-in-effect -- feature detection needs the client environment
    setSupported(ok);
    if (!ok) return;
    const storedRate = Number(readStored(RATE_KEY));
    if (storedRate > 0) setRateState(storedRate);
    setVoiceURIState(readStored(VOICE_KEY));

    // Safari and Chrome report their voices asynchronously, often empty at first.
    const load = () => setVoices(englishVoices(window.speechSynthesis.getVoices()));
    load();
    window.speechSynthesis.addEventListener("voiceschanged", load);
    return () => window.speechSynthesis.removeEventListener("voiceschanged", load);
  }, []);

  const setRate = useCallback((value: number) => {
    setRateState(value);
    writeStored(RATE_KEY, String(value));
  }, []);

  const setVoiceURI = useCallback((uri: string | null) => {
    setVoiceURIState(uri);
    writeStored(VOICE_KEY, uri);
  }, []);

  // A stored voice that is gone (another device, a novelty voice) falls back to the best one.
  const voice = useMemo(
    () => voices.find((v) => v.voiceURI === voiceURI) ?? voices[0] ?? null,
    [voices, voiceURI]
  );

  const stop = useCallback(() => {
    if (typeof window === "undefined") return;
    runRef.current += 1;
    window.speechSynthesis.cancel();
    setSpeaking(false);
    setSpeakingId(null);
  }, []);

  const speak = useCallback(
    (id: string, text: string | string[]) => {
      if (!supported) return;
      const run = ++runRef.current;
      window.speechSynthesis.cancel();
      const passages = (Array.isArray(text) ? text : [text]).filter(Boolean);
      const finish = () => {
        if (runRef.current !== run) return;
        setSpeaking(false);
        setSpeakingId(null);
      };

      passages.forEach((passage, i) => {
        const utterance = new SpeechSynthesisUtterance(passage);
        utterance.rate = rate;
        utterance.pitch = 1;
        // Never left to the browser default: on Apple devices that can be a novelty voice.
        utterance.lang = voice?.lang ?? "en-US";
        if (voice) utterance.voice = voice;
        if (i === 0) {
          utterance.onstart = () => {
            if (runRef.current !== run) return;
            setSpeaking(true);
            setSpeakingId(id);
          };
        }
        if (i === passages.length - 1) utterance.onend = finish;
        utterance.onerror = finish;
        window.speechSynthesis.speak(utterance);
      });
    },
    [rate, supported, voice]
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
      voices,
      voiceURI: voice?.voiceURI ?? null,
      setVoiceURI,
      speak,
      stop,
    }),
    [
      supported,
      speechModeOn,
      toggleSpeechMode,
      speaking,
      speakingId,
      rate,
      setRate,
      voices,
      voice,
      setVoiceURI,
      speak,
      stop,
    ]
  );

  return <SpeechContext.Provider value={value}>{children}</SpeechContext.Provider>;
}

export function useSpeechMode() {
  const ctx = useContext(SpeechContext);
  if (!ctx) throw new Error("useSpeechMode must be used within a SpeechProvider");
  return ctx;
}
