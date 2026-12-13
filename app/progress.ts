"use client";

import { useSyncExternalStore } from "react";
import { playableLessons } from "./course";

const prefix = "neura:completed:";
const activityPrefix = "neura:activity:";
const dayMilliseconds = 86_400_000;
const changed = "neura-progress";
const sessionCompletions = new Set<string>();
const sessionActivity = new Set<number>();
const trackedIds = playableLessons.map(lesson => lesson.id);
const emptySnapshot = "0".repeat(trackedIds.length);

function getSnapshot() {
  return trackedIds.map(id => {
    if (sessionCompletions.has(id)) return "1";
    try {
      return localStorage.getItem(prefix + id) === "1" ? "1" : "0";
    } catch {
      return "0";
    }
  }).join("");
}

function subscribe(notify: () => void) {
  window.addEventListener("storage", notify);
  window.addEventListener(changed, notify);
  return () => {
    window.removeEventListener("storage", notify);
    window.removeEventListener(changed, notify);
  };
}

export function useProgress() {
  const snapshot = useSyncExternalStore(subscribe, getSnapshot, () => emptySnapshot);
  const completed = playableLessons.filter((_, index) => snapshot[index] === "1").map(({ id }) => id);
  return { completed };
}

function localDay(date: Date) {
  // Use local calendar fields so daylight saving changes don't split a day.
  return Date.UTC(date.getFullYear(), date.getMonth(), date.getDate()) / dayMilliseconds;
}

function studiedOn(day: number) {
  if (sessionActivity.has(day)) return true;
  try {
    return localStorage.getItem(activityPrefix + day) === "1";
  } catch {
    return false;
  }
}

function activitySnapshot() {
  const today = localDay(new Date());
  const days = new Set(sessionActivity);
  try {
    for (let index = 0; index < localStorage.length; index++) {
      const key = localStorage.key(index);
      if (!key?.startsWith(activityPrefix)) continue;
      const day = Number(key.slice(activityPrefix.length));
      if (Number.isSafeInteger(day) && key === activityPrefix + day && localStorage.getItem(key) === "1") days.add(day);
    }
  } catch {
    // Activity recorded during this session is available with storage disabled.
  }
  return [today, ...[...days].filter(day => day <= today).sort((a, b) => a - b)].join(",");
}

function subscribeStreak(notify: () => void) {
  const unsubscribe = subscribe(notify);
  let timer: number;

  function refresh() {
    window.clearTimeout(timer);
    const now = new Date();
    const midnight = new Date(now.getFullYear(), now.getMonth(), now.getDate() + 1);
    timer = window.setTimeout(refresh, midnight.getTime() - now.getTime());
    notify();
  }

  refresh();
  window.addEventListener("focus", refresh);
  return () => {
    unsubscribe();
    window.clearTimeout(timer);
    window.removeEventListener("focus", refresh);
  };
}

export function useStreak() {
  const snapshot = useSyncExternalStore(subscribeStreak, activitySnapshot, () => "");
  const [today, ...days] = snapshot.split(",").map(Number);
  let longest = 0;
  let run = 0;
  days.forEach((day, index) => {
    run = day === days[index - 1] + 1 ? run + 1 : 1;
    longest = Math.max(longest, run);
  });
  // Yesterday's streak remains active until the end of today.
  const current = days.length && days[days.length - 1] >= today - 1 ? run : 0;
  const calendar = Array.from({ length: snapshot ? 5 : 0 }, (_, index) => {
    const day = today - 2 + index;
    const date = new Date(day * dayMilliseconds);
    return {
      label: date.toLocaleDateString("en-US", { weekday: "short", timeZone: "UTC" }),
      date: date.toISOString().slice(0, 10),
      today: day === today,
      active: days.includes(day),
    };
  });
  return { current, longest, calendar };
}

function recordActivity() {
  const today = localDay(new Date());
  if (studiedOn(today)) return false;
  try {
    localStorage.setItem(activityPrefix + today, "1");
  } catch {
    sessionActivity.add(today);
  }
  return true;
}

export function completeLesson(id: string) {
  const index = playableLessons.findIndex((lesson) => lesson.id === id);
  if (index === -1) return false;

  const firstCompletion = getSnapshot()[index] !== "1";
  if (firstCompletion) {
    try {
      localStorage.setItem(prefix + id, "1");
    } catch {
      sessionCompletions.add(id);
    }
  }
  const firstActivityToday = recordActivity();
  if (firstCompletion || firstActivityToday) window.dispatchEvent(new Event(changed));
  return firstCompletion;
}
