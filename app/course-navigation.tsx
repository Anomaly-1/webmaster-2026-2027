"use client";

import Link from "next/link";
import { useEffect, useState, useSyncExternalStore } from "react";
import "./course-path.css";

const icons = {
  learn: "M3 6l6-3 6 3 6-3v15l-6 3-6-3-6 3z M9 3v15m6-12v15",
  guide: "M12 6Q7 3 2 5v14q5-2 10 1 5-3 10-1V5q-5-2-10 1v14",
  progress: "M4 20v-6h3v6zM11 20V9h3v11zM18 20V4h3v16z",
  references: "M5 2h9l5 5v15H5zM14 2v6h5M9 12h6m-6 5h4",
  sun: "M17 12a5 5 0 1 1-10 0 5 5 0 1 1 10 0M12 1v2m0 18v2M1 12h2m18 0h2M4 4l2 2m12 12 2 2M4 20l2-2M18 6l2-2",
  moon: "M21 14A9 9 0 0 1 10 3a9.5 9.5 0 1 0 11 11Z",
  system: "M2 4h20v13H2zM12 17v4m-5 0h10",
  bolt: "M14 2 5 14h6l-1 8 9-13h-6z",
  settings: "m9.5 3 .6-1h3.8l.6 2.4 2 .9 2.2-.8 1.9 3.2-1.6 1.8.2 2.3 1.5 1.8-1.8 3.2-2.3-.4-1.9 1.1-.7 2.5h-4l-.7-2.5-1.9-1.1-2.3.4-1.8-3.2 1.5-1.8.2-2.3L3.4 7.7l1.9-3.2 2.2.8 2-.9z M15.3 11.4a3.3 3.3 0 1 1-6.6 0 3.3 3.3 0 1 1 6.6 0",
  layers: "M2 7l10-5 10 5-10 5zM2 12l10 5 10-5M2 17l10 5 10-5",
  arrow: "M4 12h16m-6-6 6 6-6 6",
  download: "M12 3v12m-5-5 5 5 5-5M3 16v5h18v-5",
  menu: "M3 5h18M3 12h18M3 19h18",
  close: "M5 5l14 14M5 19 19 5",
};

type IconName = keyof typeof icons;

export function Icon({ name }: { name: IconName }) {
  return (
    <svg aria-hidden="true" className="course-icon" viewBox="0 0 24 24" fill="none"
      stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d={icons[name]} />
    </svg>
  );
}

function subscribeTheme(update: () => void) {
  window.addEventListener("neura-theme", update);
  return () => window.removeEventListener("neura-theme", update);
}

function ThemeSwitch() {
  const theme = useSyncExternalStore(subscribeTheme,
    () => document.documentElement.dataset.theme ?? "system", () => "system");

  function chooseTheme(mode: string) {
    document.documentElement.setAttribute("data-theme", mode);
    window.dispatchEvent(new Event("neura-theme"));
    try {
      localStorage.setItem("neura:theme", mode);
    } catch {
      // The choice still applies on this page if storage is unavailable.
    }
  }

  return (
    <div className="theme-switch" role="group" aria-label="Appearance">
      {(["light", "system", "dark"] as const).map((mode, index) => {
        const title = ["Light mode", "Use device theme", "Dark mode"][index];
        return (
          <button type="button" key={mode} title={title} aria-label={title}
            aria-pressed={theme === mode} onClick={() => chooseTheme(mode)}>
            <Icon name={index === 0 ? "sun" : index === 1 ? "system" : "moon"} />
          </button>
        );
      })}
    </div>
  );
}

export function CourseNavigation({ references = false }: { references?: boolean }) {
  const [open, setOpen] = useState(false);
  const [tipDismissed, setTipDismissed] = useState(false);

  useEffect(() => {
    function dismissOnEscape(event: KeyboardEvent) {
      if (event.key === "Escape") setTipDismissed(true);
    }

    window.addEventListener("keydown", dismissOnEscape);
    return () => window.removeEventListener("keydown", dismissOnEscape);
  }, []);

  return (
    <header className="rail">
      <Link href="/" className="brand">neura</Link>
      <ThemeSwitch />
      <button className="menu-toggle" aria-label="Course navigation" aria-expanded={open}
        aria-controls="course-links" onClick={() => setOpen(!open)}>
        <Icon name={open ? "close" : "menu"} />
      </button>
      <nav id="course-links" aria-label="Course navigation" data-open={open}>
        <Link href="/#learn" onClick={() => setOpen(false)} aria-current={references ? undefined : "page"}>
          <Icon name="learn" />Learn
        </Link>
        <div className="progress-nav" data-tip-dismissed={tipDismissed}
          onPointerEnter={() => setTipDismissed(false)} onFocus={() => setTipDismissed(false)}>
          <Link href="/#progress" onClick={() => setOpen(false)} aria-describedby="progress-tip">
            <Icon name="progress" />Progress
          </Link>
          <span className="progress-tip" id="progress-tip" role="tooltip">Full progress view coming soon</span>
        </div>
        <Link href="/references" onClick={() => setOpen(false)} aria-current={references ? "page" : undefined}>
          <Icon name="references" />References
        </Link>
      </nav>
    </header>
  );
}
