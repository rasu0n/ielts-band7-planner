"use client";

import { useCallback, useEffect, useState } from "react";
import type { FlashcardState, StudySession } from "./types";

const SESSIONS_KEY = "ielts-band7-sessions-v1";
const FLASH_KEY = "ielts-band7-flashcards-v1";

// ============ Study sessions ============
function loadSessions(): StudySession[] {
  if (typeof window === "undefined") return [];
  try {
    const raw = window.localStorage.getItem(SESSIONS_KEY);
    return raw ? (JSON.parse(raw) as StudySession[]) : [];
  } catch {
    return [];
  }
}

function saveSessions(s: StudySession[]) {
  try {
    window.localStorage.setItem(SESSIONS_KEY, JSON.stringify(s));
  } catch {
    /* ignore */
  }
}

export function useStudySessions() {
  const [sessions, setSessions] = useState<StudySession[]>([]);

  useEffect(() => {
    // eslint-disable-next-line react-hooks/set-state-in-effect
    setSessions(loadSessions());
  }, []);

  const addSession = useCallback((s: StudySession) => {
    setSessions((prev) => {
      const next = [...prev, s];
      saveSessions(next);
      return next;
    });
  }, []);

  const clearSessions = useCallback(() => {
    setSessions([]);
    saveSessions([]);
  }, []);

  return { sessions, addSession, clearSessions };
}

// ============ Flashcards (Leitner) ============
function loadFlash(): FlashcardState {
  if (typeof window === "undefined") return {};
  try {
    const raw = window.localStorage.getItem(FLASH_KEY);
    return raw ? (JSON.parse(raw) as FlashcardState) : {};
  } catch {
    return {};
  }
}

function saveFlash(f: FlashcardState) {
  try {
    window.localStorage.setItem(FLASH_KEY, JSON.stringify(f));
  } catch {
    /* ignore */
  }
}

export function useFlashcards() {
  const [state, setState] = useState<FlashcardState>({});

  useEffect(() => {
    // eslint-disable-next-line react-hooks/set-state-in-effect
    setState(loadFlash());
  }, []);

  const review = useCallback((cardId: string, correct: boolean) => {
    setState((prev) => {
      const cur = prev[cardId] ?? { box: 1, lastSeen: null, correctStreak: 0 };
      const next = {
        box: correct ? Math.min(5, cur.box + 1) : 1,
        lastSeen: new Date().toISOString(),
        correctStreak: correct ? cur.correctStreak + 1 : 0,
      };
      const updated = { ...prev, [cardId]: next };
      saveFlash(updated);
      return updated;
    });
  }, []);

  const reset = useCallback(() => {
    setState({});
    saveFlash({});
  }, []);

  return { state, review, reset };
}
