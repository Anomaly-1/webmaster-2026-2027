"use client";

import { useEffect, useId, useRef, useState } from "react";
import { course } from "./course";
import { Icon } from "./course-navigation";
import type { useStreak } from "./progress";

type Control = "streak" | "settings";

export function CourseStats({ streak, completed, compact = false }: {
  streak: ReturnType<typeof useStreak>;
  completed: number;
  compact?: boolean;
}) {
  const [open, setOpen] = useState<Control | null>(null);
  const pinned = useRef<Control | null>(null);
  const row = useRef<HTMLDivElement>(null);
  const id = useId();

  function dismiss() {
    pinned.current = null;
    setOpen(null);
  }

  useEffect(() => {
    if (!open) return;
    function outside(event: PointerEvent) {
      if (!row.current?.contains(event.target as Node)) dismiss();
    }
    function escape(event: KeyboardEvent) {
      if (event.key === "Escape") dismiss();
    }
    document.addEventListener("pointerdown", outside);
    document.addEventListener("keydown", escape);
    return () => {
      document.removeEventListener("pointerdown", outside);
      document.removeEventListener("keydown", escape);
    };
  }, [open]);

  function toggle(control: Control) {
    if (pinned.current === control) return dismiss();
    pinned.current = control;
    setOpen(control);
  }

  function preview(control: Control) {
    if (pinned.current !== control) pinned.current = null;
    setOpen(control);
  }

  return (
    <div ref={row} className={compact ? "stats stats-compact" : "stats stats-wide"}
      onBlur={event => { if (!event.currentTarget.contains(event.relatedTarget)) dismiss(); }}>
      <span className="stat-pill"><Icon name="layers" />{course.length} modules</span>
      {(["streak", "settings"] as const).map(control => (
        <div key={control} className={`stat-control ${control}-control`}
          onPointerEnter={event => { if (event.pointerType === "mouse") preview(control); }}
          onPointerLeave={event => {
            if (event.pointerType === "mouse" && !pinned.current && !event.currentTarget.querySelector(":focus-visible")) setOpen(null);
          }}>
          <button type="button" className={control === "settings" ? "settings-button" : "stat-pill stat-streak"}
            aria-label={control === "settings" ? "Settings" : undefined}
            aria-expanded={open === control} aria-controls={id + control}
            onFocus={event => { if (event.currentTarget.matches(":focus-visible")) preview(control); }}
            onClick={() => toggle(control)}>
            {control === "settings" ? <Icon name="settings" /> : <><Icon name="bolt" />{streak.current}-day streak</>}
          </button>
          <div hidden={open !== control} id={id + control} className={`stat-flyout ${control}-flyout`}>
            {control === "settings" ? <p>Settings coming soon</p> : (
              <section className="streak-card" aria-label="Your streak">
                <div className="streak-total">{streak.current}<Icon name="bolt" /></div>
                <p>{streak.current ? `You’re on a ${streak.current}-day streak!` : "Finish a lesson to start your streak."}</p>
                <ol className="streak-calendar" aria-label="Activity by day">
                  {streak.calendar.map(day => (
                    <li key={day.date} data-active={day.active} aria-current={day.today ? "date" : undefined}
                      aria-label={`${day.date}${day.today ? ", today" : ""}: ${day.active ? "studied" : "no activity"}`}>
                      <i><Icon name="bolt" /></i>{day.label}
                    </li>
                  ))}
                </ol>
                <dl className="streak-record">
                  <div><dt>Max streak</dt><dd>{streak.longest}</dd></div>
                  <div><dt>Lessons complete</dt><dd>{completed}</dd></div>
                </dl>
              </section>
            )}
          </div>
        </div>
      ))}
    </div>
  );
}
