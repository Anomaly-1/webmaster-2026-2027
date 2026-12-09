"use client";

import Link from "next/link";
import { course, lessonHref, lessonXp, playableLessons } from "./course";
import { useCompletions } from "./progress";
import "./course-path.css";

const lessonIds = course.flatMap((section) => section.lessons.map((lesson) => lesson.id));

export default function CourseMap() {
  const completed = useCompletions();
  const recommended = playableLessons.find((lesson) => !completed.includes(lesson.id));

  return (
    <div className="path-page" id="learn">
      <div className="workspace">
        <header className="rail">
          <span className="brand">neura</span>
          <nav aria-label="Course navigation">
            <a className="learn-link" href="#learn">Learn</a>
            {course.map((section) => <a href={`#${section.id}`} key={section.id}>{section.title}</a>)}
            <a href="#outline">Course guide</a>
            <a href="#progress">Progress</a>
          </nav>
        </header>
        <div className="course-area">
          <main>
            <div className="banner">
              <div><small>AI literacy course</small><h1>Learning path</h1></div>
              <a href="#outline">Course guide</a>
            </div>
            {course.map((section) => (
              <section className="path-module" key={section.id} id={section.id}
                aria-labelledby={`${section.id}-heading`}>
                <h2 className="divider" id={`${section.id}-heading`}>{section.title}</h2>
                <ol className="trail" aria-label={`${section.title} lesson order`} role="list">
                  {section.lessons.map((lesson, index) => {
                    const done = completed.includes(lesson.id);
                    const isNext = recommended?.id === lesson.id;
                    const status = done ? "Completed" : !lesson.available ? "Coming soon"
                      : isNext ? "Up next" : "Available";
                    const number = String(lessonIds.indexOf(lesson.id) + 1).padStart(2, "0");
                    const node = <span className="socket" aria-hidden="true">
                      <span className="node">{done ? "✓" : isNext ? "★" : number}</span>
                    </span>;
                    const caption = <span className="caption">
                      <small>{status}</small>
                      <strong>{lesson.title}</strong>
                    </span>;

                    return (
                      <li key={lesson.id}
                        className={`step${isNext ? " start" : ""}${done ? " completed" : ""}`}>
                        {isNext && <span className="callout" aria-hidden="true">Start</span>}
                        {section.id === "understand" && (
                          <>
                            {index === 0 && (
                              <svg className="folder-graphic" aria-hidden="true" viewBox="0 0 40 32">
                                <path d="M2 27V5a3 3 0 0 1 3-3h9l5 5h16a3 3 0 0 1 3 3v17a3 3 0 0 1-3 3H5a3 3 0 0 1-3-3Z" />
                                <path d="M2 12h36" />
                              </svg>
                            )}
                            <span className="folder-branch" aria-hidden="true">
                              <svg viewBox="0 0 24 28">
                                <path d="M3 24V4a2 2 0 0 1 2-2h9l7 7v15a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2Z" />
                                <path d="M14 2v7h7M8 14h8M8 19h5" />
                              </svg>
                            </span>
                          </>
                        )}
                        {lesson.available
                          ? <Link className="step-link" href={lessonHref(lesson.id)}>{node}{caption}</Link>
                          : <>{node}{caption}</>}
                      </li>
                    );
                  })}
                </ol>
              </section>
            ))}
          </main>
          <aside aria-label="Course information">
            <div className="stats"><span>{course.length} modules</span><span>{completed.length * lessonXp} XP</span></div>
            {recommended ? (
              <section className="panel feature">
                <small>{completed.length ? "Next lesson" : "First lesson"}</small>
                <h2>{recommended.title}</h2>
                <p>{recommended.description}</p>
                <Link href={lessonHref(recommended.id)}>Start lesson</Link>
              </section>
            ) : (
              <section className="panel">
                <h2>Understand complete</h2>
                <p>All {playableLessons.length} available lessons are complete. Apply and Decide are coming soon.</p>
              </section>
            )}
            <section className="panel" id="outline">
              <h2>Course guide</h2>
              {course.map((section) => <a className="guide-link" href={`#${section.id}`} key={section.id}>{section.title}<span aria-hidden="true">→</span></a>)}
            </section>
            <section className="panel" id="progress">
              <h2>Lesson progress</h2>
              <p>{completed.length} of {lessonIds.length} complete</p>
              <progress value={completed.length} max={lessonIds.length} aria-label="Lesson completion" />
              <p>Progress and XP are saved on this device.</p>
            </section>
          </aside>
        </div>
      </div>
    </div>
  );
}
