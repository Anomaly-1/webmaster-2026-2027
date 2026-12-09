"use client";

import { useSyncExternalStore } from "react";
import { playableLessons } from "./course";

const prefix = "neura:completed:";
const changed = "neura-progress";
const sessionCompletions = new Set<string>();
const emptySnapshot = "0".repeat(playableLessons.length);

function getSnapshot() {
  return playableLessons.map(({ id }) => {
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

export function useCompletions() {
  const snapshot = useSyncExternalStore(subscribe, getSnapshot, () => emptySnapshot);
  return playableLessons.filter((_, index) => snapshot[index] === "1").map(({ id }) => id);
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
