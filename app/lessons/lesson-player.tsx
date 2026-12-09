"use client";

import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { lessonHref, lessonXp, type LessonSummary } from "../course";
import type { LessonContent } from "../lesson-content";
import { completeLesson, useCompletions } from "../progress";
import LessonDemo from "./demos";
import LessonScene from "./lesson-scene";
import "./lesson.css";

const stages = ["Explore", "Experiment", "Quick check", "Takeaway"];

export default function LessonPlayer({ lesson, content, next }: {
  lesson: LessonSummary;
  content: LessonContent;
  next?: LessonSummary;
}) {
  const completed = useCompletions();
  const [stage, setStage] = useState(0);
  const [triedDemo, setTriedDemo] = useState(false);
  const [answer, setAnswer] = useState<number | null>(null);
  const [checked, setChecked] = useState(false);
  const [earned, setEarned] = useState<number | null>(null);
  const heading = useRef<HTMLHeadingElement>(null);
  const finished = earned !== null;
  const correct = answer === content.correct;

  useEffect(() => {
    heading.current?.focus({ preventScroll: true });
    window.scrollTo(0, 0);
  }, [stage, finished]);

  function previousStage() {
    if (stage === 2) setTriedDemo(false);
    setChecked(false);
    setAnswer(null);
    setStage(stage - 1);
  }

  function nextStage() {
    if (stage === 2) {
      if (!checked) {
        setChecked(true);
        return;
      }
      if (!correct) {
        setChecked(false);
        setAnswer(null);
        return;
      }
    }
    if (stage === stages.length - 1) {
      setEarned(completeLesson(lesson.id) ? lessonXp : 0);
      return;
    }
    setStage(stage + 1);
  }

  const title = [content.concept, content.demoTitle, content.question, "What to remember"][stage];
  const action = stage === 2 && !checked ? "Check answer"
    : stage === 2 && !correct ? "Try again"
    : stage === 3 ? "Finish lesson" : stage === 0 ? "Try it out" : "Continue";

  return (
    <div className="lesson-workspace">
      <header className="shell lesson-top">
        <Link href="/" className="back-link"><span aria-hidden="true">←</span> Course map</Link>
        <p>{lesson.title}</p>
        <span className="xp-counter"><span aria-hidden="true">✦</span> {completed.length * lessonXp} XP</span>
      </header>
      <main className="shell lesson-shell">
        <section className={finished ? "lesson-finish" : "lesson-sheet"} aria-labelledby="lesson-heading">
          <div className="lesson-content">
            <p className="eyebrow">{finished ? "Lesson complete" : `0${stage + 1} / 04 · ${stages[stage]}`}</p>
            <h1 id="lesson-heading" ref={heading} tabIndex={-1}>{finished ? lesson.title : title}</h1>
            {finished ? (
              <>
                <p className="award">{earned ? `You earned ${earned} XP.` : "You’ve already earned XP for this lesson."}</p>
                <div className="finish-links">
                  {next && <Link href={lessonHref(next.id)} className="primary-button">Next lesson →</Link>}
                  <Link href="/" className={next ? "secondary-button" : "primary-button"}>Back to course map</Link>
                </div>
              </>
            ) : (
              <>
                {stage === 0 && content.explanation.split("\n").map(line => <p key={line}>{line}</p>)}
                {stage === 1 && <p>{content.demoInstruction}</p>}
                {stage === 2 && <p>Choose one answer.</p>}
                {stage === 3 && (
                  <>
                    <p>{content.takeaway}</p>
                    {content.resource && (
                      <a className="resource-link" href={content.resource.url} target="_blank" rel="noreferrer">
                        {content.resource.label} <span className="sr-only">(opens in a new tab)</span> ↗
                      </a>
                    )}
                  </>
                )}
              </>
            )}
          </div>
          {finished || stage === 0 || stage === 3 ? <LessonScene demo={content.demo} /> :
            stage === 1 ? <LessonDemo name={content.demo} onInteract={() => setTriedDemo(true)} /> : (
              <div className="quiz-panel">
                <fieldset className="choices" disabled={checked}>
                  <legend className="sr-only">{content.question}</legend>
                  {content.choices.map((choice, index) => (
                    <label className="answer-choice" key={choice} data-selected={answer === index}>
                      <input className="sr-only" type="radio" name="answer" checked={answer === index} onChange={() => setAnswer(index)} />
                      <span className="answer-letter" aria-hidden="true">{String.fromCharCode(65 + index)}</span>
                      {choice}
                    </label>
                  ))}
                </fieldset>
                <div role="status">
                  {checked && <p className="quiz-feedback" data-correct={correct}><strong>{correct ? "Correct. " : "Try another answer. "}</strong>{correct ? content.feedback : content.hint}</p>}
                </div>
              </div>
            )}
        </section>
      </main>
      {!finished && (
        <footer className="shell lesson-actions">
          {stage > 0 ? <button className="secondary-button" type="button" onClick={previousStage}>← Back</button> : <span />}
          <ol className="stage-list" aria-label="Lesson progress">
            {stages.map((label, index) => (
              <li key={label} aria-current={stage === index ? "step" : undefined} data-done={index < stage}>
                <span>{label}</span>
              </li>
            ))}
          </ol>
          <button className="primary-button" type="button" onClick={nextStage}
            disabled={(stage === 1 && !triedDemo) || (stage === 2 && answer === null)}>
            {action} <span aria-hidden="true">→</span>
          </button>
        </footer>
      )}
    </div>
  );
}
