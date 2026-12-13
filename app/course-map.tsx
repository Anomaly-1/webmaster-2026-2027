"use client";

import Link from "next/link";
import { useLayoutEffect, useRef, useState } from "react";
import { course, lessonHref, playableLessons } from "./course";
import { CourseNavigation, Icon } from "./course-navigation";
import { CourseStats } from "./course-stats";
import { useProgress, useStreak } from "./progress";

const lessonIds = course.flatMap(section => section.lessons.map(lesson => lesson.id));

// Solve the corners from the tile centers so all diagonals have the same slope.
function route(slope: number) {
  const row = 160;
  const run = row / slope;
  const upperX = 465 - 80 - (run - 100) / 2;
  const lowerX = 300 - run / 2;
  const corner = (x: number, y: number, dx: number, dy: number) =>
    `L${x + dx} ${y - dy} Q${x} ${y} ${x + dx} ${y + dy}`;
  return [
    "M250 78",
    `L322 ${78 - 72 * slope} Q330 ${78 - 80 * slope} 338 ${78 - 72 * slope}`,
    corner(465, 78 + 55 * slope, -8, 8 * slope),
    corner(upperX, 238 - (350 - upperX) * slope, 8, 8 * slope),
    "L350 238",
    corner(lowerX, 238 + (350 - lowerX) * slope, 8, 8 * slope),
    "L250 398",
  ].join(" ");
}

const signalTraces = [
  { path: "M204 220l-60 35-42-24-67 39 62 36-43 25 24 14-43 25", end: [35, 370] },
  { path: "M458 311l-90 52 53 31", end: [421, 394] },
];

function Circuit() {
  const svg = useRef<SVGSVGElement>(null);
  const [slope, setSlope] = useState(.6);

  useLayoutEffect(() => {
    const board = svg.current;
    if (!board) return;
    function measure(width: number, height: number) {
      if (width && height) {
        // The SVG and tile rows scale independently. Match the rendered tile's 30° edge.
        setSlope(width < 480 ? Math.tan(Math.PI / 6) * (width / 500) / (height / 480) : .6);
      }
    }
    measure(board.clientWidth, board.clientHeight);
    const observer = new ResizeObserver(([entry]) => measure(entry.contentRect.width, entry.contentRect.height));
    observer.observe(board);
    return () => observer.disconnect();
  }, []);

  return (
    <>
    <svg className="circuit" aria-hidden="true" viewBox="0 0 500 480">
      <g className="traces">
        <path d="M40 60l92 53-35 20 26 15-59 34M43 410l60 35 47-27" />
        <path d="M453 30l-41 24 32 18M353 404l76 44" />
        {signalTraces.map(({ path }) => <path key={path} d={path} />)}
        {[[40,60],[64,182],[204,220],[35,370],[43,410],[150,418],[453,30],[444,72],[458,311],[421,394],[353,404],[429,448]].map(([x,y]) =>
          <ellipse key={x + "-" + y} cx={x} cy={y} rx="5" ry="3" />)}
      </g>
      <g className="trace-signals">
        {signalTraces.map(({ path, end: [x, y] }) => (
          <g className="trace-signal" key={path}>
            <path d={path} pathLength="100" />
            <ellipse cx={x} cy={y} rx="5" ry="3" />
          </g>
        ))}
      </g>
    </svg>
    <svg ref={svg} className="circuit" aria-hidden="true" viewBox="0 0 500 480" preserveAspectRatio="none">
      <path className="route-line" d={route(slope)} />
    </svg>
    </>
  );
}

function Tile({ done, locked, index }: { done: boolean; locked: boolean; index: number }) {
  return (
    <span className="tile" aria-hidden="true">
      <span className="beam"><i /><i /></span>
      <svg viewBox="0 0 100 76" className="platform">
        <path fill="var(--base)" d="M2 31v15q0 3 4 5l39 22q5 3 10 0l39-22q4-2 4-5V31Z"/>
        <path fill="var(--side)" d="M2 31v15q0 3 4 5l39 22 5 1V54Z"/>
        <path fill="var(--face)" stroke="var(--rim)" strokeWidth="1.5" d="M5 27 45 4q5-3 10 0l40 23q6 4 0 8L55 58q-5 3-10 0L5 35q-6-4 0-8Z"/>
        <path fill="white" opacity=".22" d="M15 31 50 11 85 31 50 51Z"/>
        <path fill="white" opacity=".15" d="M4 31 45 6q5-3 10 0l40 24-47-5Z"/>
        <g stroke="white" strokeWidth="4" strokeLinecap="round" strokeLinejoin="round" fill="none">
          {done ? <path d="m40 31 7 4 14-9" /> : locked ? (
            <path strokeWidth="3" d="M42 30h16v10H42zM45 30v-4a5 5 0 0 1 10 0v4"/>
          ) : index === 0 ? <path fill="white" d="M45 23v15l14-8Z"/> :
            index === 1 ? <path d="M39 31l7-4m8 8 7-4m-18-6 14 12m-7-4 4-5"/> :
              <path d="m39 30 6-4m-6 4 6 4m16-4-6-4m6 4-6 4m-3-11-4 14"/>}
        </g>
      </svg>
    </span>
  );
}

function MapEntrance() {
  return (
    <div className="map-entrance" aria-hidden="true" onAnimationEnd={event => {
      if (event.target === event.currentTarget) document.documentElement.dataset.mapEntered = "true";
    }}>
      <div className="entrance-mark">
        <svg viewBox="0 0 304 64" fill="none">
          <path className="wire" d="M4 46h65l34-29h49l-21 30h46l34-29h89" />
          <path className="pulse blue" pathLength="1" d="M4 46h65l34-29h49l-21 30h46l34-29h89" />
          <path className="pulse pink" pathLength="1" d="M300 18h-89l-34 29h-46l21-30h-49L69 46H4" />
        </svg>
        <b>neura</b>
      </div>
    </div>
  );
}

export default function CourseMap() {
  const { completed } = useProgress();
  const streak = useStreak();
  const recommended = playableLessons.find(lesson => !completed.includes(lesson.id));

  return (
    <div className="path-page" id="learn">
      <MapEntrance />
      <CourseNavigation />
      <div className="course-area">
        <main>
          <div className="banner">
            <div><small>AI literacy course</small><h1>Learning path</h1></div>
            <a href="#outline" aria-label="Course guide" title="Course guide"><Icon name="guide" /></a>
          </div>
          <CourseStats completed={completed.length} streak={streak} compact />
          {course.map(section => (
            <section className="path-module" key={section.id} id={section.id}
              aria-labelledby={section.id + "-heading"}>
              <h2 className="divider" id={section.id + "-heading"}>{section.title}</h2>
              <div className="map-board">
                <Circuit />
                <ol className="trail" aria-label={section.title + " lesson order"}>
                  {section.lessons.map((lesson, index) => {
                    const done = completed.includes(lesson.id);
                    const upNext = recommended?.id === lesson.id;
                    const state = done ? "done" : upNext ? "next" : lesson.available ? "ready" : "locked";
                    const contents = (
                      <>
                        <Tile done={done} locked={!lesson.available} index={index} />
                        <strong>{lesson.title}</strong>
                        <small>{done ? "Completed" : upNext ? "Start lesson" : lesson.available ? "Available" : "Coming soon"}</small>
                      </>
                    );
                    return (
                      <li key={lesson.id} className="step" data-state={state}>
                        {lesson.available
                          ? <Link href={lessonHref(lesson.id)}>{contents}</Link>
                          : <div aria-disabled="true">{contents}</div>}
                      </li>
                    );
                  })}
                </ol>
              </div>
            </section>
          ))}
        </main>
        <aside aria-label="Course information">
          <CourseStats completed={completed.length} streak={streak} />
          {recommended ? (
            <section className="panel feature">
              <small>{completed.length ? "Next lesson" : "First lesson"}</small>
              <h2>{recommended.title}</h2>
              <p>{recommended.description}</p>
              <Link href={lessonHref(recommended.id)}>Start lesson <Icon name="arrow" /></Link>
            </section>
          ) : (
            <section className="panel">
              <h2>Module 1 complete</h2>
              <p>All {playableLessons.length} available lessons are complete. Apply and Decide are coming soon.</p>
            </section>
          )}
          <section className="panel" id="outline">
            <h2><Icon name="guide" />Course guide</h2>
            {course.map(section => (
              <a className="guide-link" key={section.id} href={"#" + section.id}>
                {section.title}<Icon name="arrow" />
              </a>
            ))}
          </section>
          <section className="panel" id="progress">
            <h2><Icon name="progress" />Lesson progress</h2>
            <p>{completed.length} of {lessonIds.length} complete</p>
            <progress value={completed.length} max={lessonIds.length} aria-label="Lesson completion" />
            <p>Finish a lesson each day to keep your streak. Your progress is saved on this device.</p>
          </section>
        </aside>
      </div>
    </div>
  );
}
