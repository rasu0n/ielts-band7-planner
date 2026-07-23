"use client";

import { useCallback, useEffect, useState } from "react";
import type { CustomTask, ProgressBundle, ProgressState, TestResult } from "./types";

const KEY = "ielts-band7-progress-v1";

const DEFAULT: ProgressState = {
  tasks: {},
  weeklyTests: {},
  monthlyTests: {},
  notes: {},
  customTasks: {},
  lastVisited: null,
};

function load(): ProgressState {
  if (typeof window === "undefined") return DEFAULT;
  try {
    const raw = window.localStorage.getItem(KEY);
    if (!raw) return DEFAULT;
    const parsed = JSON.parse(raw) as Partial<ProgressState>;
    return {
      tasks: parsed.tasks || {},
      weeklyTests: parsed.weeklyTests || {},
      monthlyTests: parsed.monthlyTests || {},
      notes: parsed.notes || {},
      customTasks: parsed.customTasks || {},
      lastVisited: parsed.lastVisited ?? null,
    };
  } catch {
    return DEFAULT;
  }
}

function save(next: ProgressState) {
  try {
    window.localStorage.setItem(KEY, JSON.stringify(next));
  } catch {
    /* ignore */
  }
}

export function useProgress() {
  const [state, setState] = useState<ProgressState>(DEFAULT);
  const [loaded, setLoaded] = useState(false);

  useEffect(() => {
    // eslint-disable-next-line react-hooks/set-state-in-effect
    setState(load());
    setLoaded(true);
  }, []);

  const persist = useCallback((next: ProgressState) => {
    setState(next);
    save(next);
  }, []);

  const toggleTask = useCallback((taskId: string) => {
    setState((prev) => {
      const next: ProgressState = {
        ...prev,
        tasks: { ...prev.tasks, [taskId]: !prev.tasks[taskId] },
      };
      save(next);
      return next;
    });
  }, []);

  const saveWeeklyTest = useCallback((result: TestResult) => {
    setState((prev) => {
      const next: ProgressState = {
        ...prev,
        weeklyTests: { ...prev.weeklyTests, [result.testId]: result },
      };
      save(next);
      return next;
    });
  }, []);

  const saveMonthlyTest = useCallback((result: TestResult) => {
    setState((prev) => {
      const next: ProgressState = {
        ...prev,
        monthlyTests: { ...prev.monthlyTests, [result.testId]: result },
      };
      save(next);
      return next;
    });
  }, []);

  const setNote = useCallback((dayId: string, text: string) => {
    setState((prev) => {
      const notes = { ...prev.notes };
      if (!text.trim()) delete notes[dayId];
      else notes[dayId] = text;
      const next = { ...prev, notes };
      save(next);
      return next;
    });
  }, []);

  const addCustomTask = useCallback((dayId: string, task: CustomTask) => {
    setState((prev) => {
      const existing = prev.customTasks[dayId] || [];
      const next = {
        ...prev,
        customTasks: { ...prev.customTasks, [dayId]: [...existing, task] },
      };
      save(next);
      return next;
    });
  }, []);

  const removeCustomTask = useCallback((dayId: string, taskId: string) => {
    setState((prev) => {
      const existing = prev.customTasks[dayId] || [];
      const next = {
        ...prev,
        customTasks: { ...prev.customTasks, [dayId]: existing.filter((t) => t.id !== taskId) },
      };
      save(next);
      return next;
    });
  }, []);

  const setLastVisited = useCallback((id: string) => {
    setState((prev) => {
      if (prev.lastVisited === id) return prev;
      const next = { ...prev, lastVisited: id };
      save(next);
      return next;
    });
  }, []);

  const reset = useCallback(() => {
    persist(DEFAULT);
  }, [persist]);

  // ===== Export / Import =====
  const exportBundle = useCallback((): ProgressBundle => {
    return {
      version: 1,
      exportedAt: new Date().toISOString(),
      progress: state,
    };
  }, [state]);

  const importBundle = useCallback(
    (bundle: ProgressBundle): boolean => {
      try {
        if (!bundle?.progress) return false;
        const next: ProgressState = {
          tasks: bundle.progress.tasks || {},
          weeklyTests: bundle.progress.weeklyTests || {},
          monthlyTests: bundle.progress.monthlyTests || {},
          notes: bundle.progress.notes || {},
          customTasks: bundle.progress.customTasks || {},
          lastVisited: bundle.progress.lastVisited ?? null,
        };
        persist(next);
        return true;
      } catch {
        return false;
      }
    },
    [persist]
  );

  return {
    state,
    loaded,
    toggleTask,
    saveWeeklyTest,
    saveMonthlyTest,
    setNote,
    addCustomTask,
    removeCustomTask,
    setLastVisited,
    reset,
    exportBundle,
    importBundle,
  };
}
