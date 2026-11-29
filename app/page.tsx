import Image from "next/image";
import { course } from "./course";

const lessons = course.flatMap((section) =>
  section.lessons.map((lesson, index) => ({ lesson, section, startsSection: index === 0 }))
);
const first = lessons[0];

export default function Home() {
  return (
    <div className="workspace" id="learn">
      <header className="rail">
        <span className="brand">neura</span>
        <nav aria-label="Course navigation">
          <a className="learn-link" href="#learn">Learn</a>
          {course.map(section => <a href={`#${section.id}`} key={section.id}>{section.title}</a>)}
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
          <h2 className="divider">Your lessons</h2>
          <div className="map">
            <Image className="guide" src="/neura-guide.webp" alt="" width={150} height={137} />
            <ol className="trail" aria-label="Lesson order">
              {lessons.map(({ lesson, section, startsSection }, index) => (
                <li key={lesson.id} id={startsSection ? section.id : undefined} className={`step ${lesson.state}`}>
                  {lesson.state === "start" && <span className="callout">Start</span>}
                  <span className="socket" aria-hidden="true">
                    <span className="node">{lesson.state === "start" ? "★" : String(index + 1).padStart(2, "0")}</span>
                  </span>
                  <span className="caption">
                    <small>{section.title}{lesson.state === "next" && " · Up next"}</small>
                    <strong>{lesson.title}</strong>
                    {lesson.state === "later" && <span className="sr-only">Later</span>}
                  </span>
                </li>
              ))}
            </ol>
          </div>
        </main>
        <aside aria-label="Course information">
          <div className="stats"><span>▦ &nbsp; {course.length} sections</span><span>◆ &nbsp; {lessons.length} lessons</span></div>
          {first && <section className="panel feature">
            <small>First lesson</small><h2>{first.lesson.title}</h2><p>{first.lesson.description}</p>
            <a href={`#${first.section.id}`}>Find on path</a>
          </section>}
          <section className="panel" id="outline">
            <h2>Course guide</h2>
            {course.map(section => <a className="guide-link" href={`#${section.id}`} key={section.id}>{section.title}<span aria-hidden="true">→</span></a>)}
          </section>
          <section className="panel" id="progress"><h2>Lesson progress</h2><p>Preview · 0 of {lessons.length} complete</p><progress value={0} max={lessons.length || 1} aria-label="Sample lesson completion" /></section>
        </aside>
      </div>
    </div>
  );
}
