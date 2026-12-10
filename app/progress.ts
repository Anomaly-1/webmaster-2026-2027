"use client";

import { useSyncExternalStore } from "react";
import { lessonXp, playableLessons, previousLessons } from "./course";

const prefix = "neura:completed:";
const changed = "neura-progress";
const sessionCompletions = new Set<string>();
const trackedIds = [...playableLessons.map(lesson => lesson.id), ...previousLessons.keys()];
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
  const earned = trackedIds.filter((_, index) => snapshot[index] === "1").length;
  return { completed, xp: earned * lessonXp };
}

export function completeLesson(id: string) {
  const index = playableLessons.findIndex((lesson) => lesson.id === id);
  if (index === -1 || getSnapshot()[index] === "1") return false;

  try {
    localStorage.setItem(prefix + id, "1");
  } catch {
    sessionCompletions.add(id);
  }
  window.dispatchEvent(new Event(changed));
  return true;
}
