"use client";

import { createContext, useContext, useMemo } from "react";
import dayjs from "dayjs";
import { usePersistentState } from "@/lib/usePersistentState";

type Settings = {
  studyTargetMinutes: number;
  sleepTargetMinutes: number;
  habitsTarget: number;
  pomodoroMinutes: number;
};

type SleepEntry = {
  minutes: number;
  quality: number;
  note?: string;
};

type Habit = {
  id: string;
  name: string;
  icon?: string;
  createdAt: string;
};

type YouTubeLink = {
  id: string;
  title: string;
  url: string;
  addedAt: string;
};

type HabitCompletions = Record<string, Record<string, boolean>>;

type AppDataContextValue = {
  settings: Settings;
  updateSettings: (next: Partial<Settings>) => void;
  studyEntries: Record<string, number>;
  updateStudyMinutes: (date: string, minutes: number) => void;
  getRecentStudyData: (days: number) => { date: string; minutes: number }[];
  sleepEntries: Record<string, SleepEntry>;
  updateSleepEntry: (date: string, entry: SleepEntry) => void;
  habits: Habit[];
  addHabit: (habit: { name: string; icon?: string }) => void;
  removeHabit: (id: string) => void;
  habitCompletions: HabitCompletions;
  toggleHabitCompletion: (habitId: string, date: string) => void;
  youtubeLinks: YouTubeLink[];
  addYouTubeLink: (link: { title: string; url: string }) => void;
  removeYouTubeLink: (id: string) => void;
  todaysSummary: {
    studyMinutes: number;
    sleepMinutes: number;
    habitsCompleted: number;
    habitTotal: number;
    sleepQuality: number | null;
  };
};

const defaultSettings: Settings = {
  studyTargetMinutes: 300,
  sleepTargetMinutes: 480,
  habitsTarget: 3,
  pomodoroMinutes: 25,
};

const AppDataContext = createContext<AppDataContextValue | undefined>(undefined);

function getUID() {
  if (typeof crypto !== "undefined" && "randomUUID" in crypto) {
    return crypto.randomUUID();
  }
  return Math.random().toString(36).slice(2, 10);
}

export function AppDataProvider({ children }: { children: React.ReactNode }) {
  const [settings, setSettings] = usePersistentState<Settings>(
    "learnnova-settings",
    defaultSettings,
  );
  const [studyEntries, setStudyEntries] = usePersistentState<Record<string, number>>(
    "learnnova-study",
    {},
  );
  const [sleepEntries, setSleepEntries] = usePersistentState<Record<string, SleepEntry>>(
    "learnnova-sleep",
    {},
  );
  const [habits, setHabits] = usePersistentState<Habit[]>(
    "learnnova-habits",
    [],
  );
  const [habitCompletions, setHabitCompletions] = usePersistentState<HabitCompletions>(
    "learnnova-habit-completions",
    {},
  );
  const [youtubeLinks, setYoutubeLinks] = usePersistentState<YouTubeLink[]>(
    "learnnova-youtube-links",
    [],
  );

  const updateSettings = (next: Partial<Settings>) => {
    setSettings((prev) => ({ ...prev, ...next }));
  };

  const updateStudyMinutes = (date: string, minutes: number) => {
    setStudyEntries((prev) => ({
      ...prev,
      [date]: Math.max(0, minutes),
    }));
  };

  const getRecentStudyData = (days: number) => {
    return Array.from({ length: days })
      .map((_, index) => {
        const date = dayjs().subtract(days - index - 1, "day");
        const key = date.format("YYYY-MM-DD");
        return {
          date: date.format("DD MMM"),
          minutes: studyEntries[key] ?? 0,
        };
      });
  };

  const updateSleepEntry = (date: string, entry: SleepEntry) => {
    setSleepEntries((prev) => ({
      ...prev,
      [date]: entry,
    }));
  };

  const addHabit = (habit: { name: string; icon?: string }) => {
    setHabits((prev) => [
      ...prev,
      {
        id: getUID(),
        name: habit.name,
        icon: habit.icon,
        createdAt: new Date().toISOString(),
      },
    ]);
  };

  const removeHabit = (id: string) => {
    setHabits((prev) => prev.filter((habit) => habit.id !== id));
    setHabitCompletions((prev) => {
      const next = { ...prev };
      delete next[id];
      return next;
    });
  };

  const toggleHabitCompletion = (habitId: string, date: string) => {
    setHabitCompletions((prev) => {
      const current = prev[habitId]?.[date] ?? false;
      return {
        ...prev,
        [habitId]: {
          ...prev[habitId],
          [date]: !current,
        },
      };
    });
  };

  const addYouTubeLink = (link: { title: string; url: string }) => {
    setYoutubeLinks((prev) => [
      ...prev,
      {
        id: getUID(),
        title: link.title,
        url: link.url,
        addedAt: new Date().toISOString(),
      },
    ]);
  };

  const removeYouTubeLink = (id: string) => {
    setYoutubeLinks((prev) => prev.filter((item) => item.id !== id));
  };

  const todaysSummary = useMemo(() => {
    const todayKey = dayjs().format("YYYY-MM-DD");
    const studyMinutes = studyEntries[todayKey] ?? 0;
    const sleepEntry = sleepEntries[todayKey];
    const sleepMinutes = sleepEntry?.minutes ?? 0;
    const sleepQuality = sleepEntry?.quality ?? null;

    const habitTotal = habits.length || settings.habitsTarget;
    const habitsCompleted = habits.reduce((count, habit) => {
      return habitCompletions[habit.id]?.[todayKey] ? count + 1 : count;
    }, 0);

    return {
      studyMinutes,
      sleepMinutes,
      habitsCompleted,
      habitTotal,
      sleepQuality,
    };
  }, [habitCompletions, habits, settings.habitsTarget, sleepEntries, studyEntries]);

  const value = useMemo<AppDataContextValue>(
    () => ({
      settings,
      updateSettings,
      studyEntries,
      updateStudyMinutes,
      getRecentStudyData,
      sleepEntries,
      updateSleepEntry,
      habits,
      addHabit,
      removeHabit,
      habitCompletions,
      toggleHabitCompletion,
      youtubeLinks,
      addYouTubeLink,
      removeYouTubeLink,
      todaysSummary,
    }),
    [
      settings,
      studyEntries,
      sleepEntries,
      habits,
      habitCompletions,
      youtubeLinks,
      todaysSummary,
    ],
  );

  return <AppDataContext.Provider value={value}>{children}</AppDataContext.Provider>;
}

export function useAppData() {
  const context = useContext(AppDataContext);
  if (!context) {
    throw new Error("useAppData must be used within AppDataProvider");
  }
  return context;
}

