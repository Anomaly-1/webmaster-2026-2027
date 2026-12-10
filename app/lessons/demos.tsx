"use client";

import Image from "next/image";
import { useState } from "react";
import type { LessonContent } from "../lesson-content";

type DemoProps = { onInteract: () => void };

const portraits = [
  {
    src: "/portrait-b.png",
    alt: "Orange tabby against a leafy garden and wooden fence, with sunlight on its fur.",
    answer: "AI-generated",
    evidence: "We generated this portrait with OpenAI’s image tool for this exercise. The prompt specified a garden and natural daylight. Convincing shadows can be generated too.",
  },
  {
    src: "/portrait-a.jpg",
    alt: "Close-up of an orange cat looking toward the camera, with a softly blurred background.",
    answer: "Real photo",
    evidence: "Fir0002 uploaded this photograph in 2005. Its public file history documents its origin. The soft background is a camera effect that AI can imitate.",
  },
];

function MediaLab({ onInteract }: DemoProps) {
  const [index, setIndex] = useState(0);
  const [guess, setGuess] = useState("");
  const portrait = portraits[index];
  const last = index === portraits.length - 1;

  return (
    <div className="demo">
      <div className="lab-label">Portrait {index + 1} of {portraits.length}</div>
      <Image className="portrait" key={portrait.src} src={portrait.src} alt={portrait.alt}
        width={768} height={512} sizes="(max-width: 600px) 94vw, 520px" />
      <div className="lab-options">
        {["Real photo", "AI-generated"].map(option => (
          <button className="lab-option" key={option} disabled={!!guess} aria-pressed={guess === option}
            onClick={() => {
              setGuess(option);
              if (last) onInteract();
            }}>{option}</button>
        ))}
      </div>
      <div role="status">
        {guess && (
          <div className="lab-result">
            <strong>{guess === portrait.answer ? "Correct" : "Look again"} · {portrait.answer}</strong>
            <p>{portrait.evidence}</p>
            {last && <a href="https://commons.wikimedia.org/wiki/File:Cat03.jpg" target="_blank" rel="noreferrer">View the file history ↗</a>}
          </div>
        )}
      </div>
      {guess && !last && (
        <button className="secondary-button" onClick={() => { setGuess(""); setIndex(index + 1); }}>
          Next portrait →
        </button>
      )}
      <small className="lab-credit">Images by Fir0002/Flagstaffotos (<a href="https://creativecommons.org/licenses/by-nc/3.0/" target="_blank" rel="noreferrer">CC BY-NC 3.0</a>, cropped for display) and OpenAI.</small>
    </div>
  );
}

const verdicts = ["Supported", "Contradicted", "Unverified"];
const claims = [
  {
    text: "Doors open at 4 p.m.",
    answer: "Supported",
    reason: "The first line explicitly gives the opening time.",
  },
  {
    text: "A free bus leaves at 6 p.m.",
    answer: "Unverified",
    reason: "The notice gives an end time, but says nothing about transportation. Ask the organizer before counting on a ride.",
  },
  {
    text: "Meet in the gym.",
    answer: "Contradicted",
    reason: "The update explicitly moves the event out of the gym. Use the library in your corrected summary.",
  },
];

function ClaimsLab({ onInteract }: DemoProps) {
  const [index, setIndex] = useState(0);
  const [choice, setChoice] = useState("");
  const claim = claims[index];
  const last = index === claims.length - 1;
  const correct = choice === claim.answer;

  return (
    <div className="demo">
      <div className="notice">
        <div className="lab-label">School notice · Science night</div>
        <p>Doors open at 4 p.m. on Friday. Exhibits close at 6 p.m.</p>
        <p><strong>Room update</strong> — We’ve moved from the gym to the library.</p>
      </div>
      <div className="lab-label">AI summary · Claim {index + 1} of {claims.length}</div>
      <blockquote>“{claim.text}”</blockquote>
      <div className="lab-options verdicts">
        {verdicts.map(option => (
          <button className="lab-option" key={option} disabled={correct} aria-pressed={choice === option}
            onClick={() => {
              setChoice(option);
              if (last && option === claim.answer) onInteract();
            }}>{option}</button>
        ))}
      </div>
      <div role="status">
        {choice && <div className="lab-result">
          <strong>{correct ? "Correct" : "Try another verdict"}</strong>
          <p>{claim.reason}</p>
          {last && correct && <p><strong>Edited summary</strong> — Science night runs Friday from 4 to 6 p.m. in the library. Check with the organizer about rides.</p>}
        </div>}
      </div>
      {correct && !last && (
        <button className="secondary-button" onClick={() => { setIndex(index + 1); setChoice(""); }}>
          Next claim →
        </button>
      )}
    </div>
  );
}

function BiasLab({ onInteract }: DemoProps) {
  const [members, setMembers] = useState(80);
  const [reversed, setReversed] = useState(false);
  const support = 20 + members * .6;
  const majority = support > 50 ? "Most respondents want the lounge" :
    support < 50 ? "Most respondents oppose the lounge" : "Respondents are evenly split";

  function changeSample(count: number) {
    setMembers(count);
    if (count < 50) {
      setReversed(true);
      onInteract();
    }
  }

  return (
    <div className="demo">
      <div className="notice">
        <div className="lab-label">Sample of 100 students</div>
        <label htmlFor="sample">Esports club members <strong>{members}</strong></label>
        <input type="range" id="sample" min="0" max="100" step="5" value={members}
          onChange={event => changeSample(Number(event.currentTarget.value))} />
        <p className="sample-count">Other students <strong>{100 - members}</strong></p>
        <div className="lab-options">
          <button className="lab-option" onClick={() => changeSample(80)}>80 members</button>
          <button className="lab-option" onClick={() => changeSample(20)}>20 members</button>
        </div>
      </div>
      <div className="lab-result" role="status">
        <div className="lab-label">AI headline</div>
        <blockquote>“{majority}”</blockquote>
        <div className="poll-bar" aria-hidden="true"><span style={{ width: support + "%" }} /></div>
        <div className="poll-count"><strong>{support} in favor</strong><strong>{100 - support} opposed</strong></div>
        <p>{members * 4 / 5} club members and {(100 - members) / 5} other students voted yes.</p>
      </div>
      <p className="lab-hint">{reversed
        ? "The first sample showed 68% in favor. You flipped the headline by changing the sample. To speak for the school, find out how many students actually belong to the club."
        : "Move the slider until more students oppose the lounge than support it."}</p>
    </div>
  );
}

const demos = { media: MediaLab, claims: ClaimsLab, bias: BiasLab };

export default function LessonDemo({ name, onInteract }: DemoProps & { name: LessonContent["demo"] }) {
  const Demo = demos[name];
  return <Demo onInteract={onInteract} />;
}
