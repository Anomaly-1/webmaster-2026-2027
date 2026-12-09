"use client";

import { useState } from "react";
import type { LessonContent } from "../lesson-content";

const videos = [
  { title: "Build a mini robot", topic: "Tech" },
  { title: "Why games lag", topic: "Tech" },
  { title: "Sketch a comic character", topic: "Art" },
  { title: "Make a two-color poster", topic: "Art" },
];

function Recommend({ onInteract }: { onInteract: () => void }) {
  const [picks, setPicks] = useState<number[]>([]);
  const tech = picks.filter((index) => videos[index].topic === "Tech").length;
  const recommendation = ["Make a stop-motion scene", "Animate a game character", "How a robot sees"][tech];

  function select(index: number) {
    const next = picks.includes(index)
      ? picks.filter((pick) => pick !== index)
      : [...picks.slice(-1), index];
    setPicks(next);
    if (next.length === 2) onInteract();
  }

  return (
    <div className="demo">
      <div className="lab-options" role="group" aria-label="Video choices">
        {videos.map(({ title, topic }, index) => (
          <button type="button" className="lab-option" aria-pressed={picks.includes(index)} onClick={() => select(index)} key={title}>
            <span>{title}</span><small>{topic}</small>
          </button>
        ))}
      </div>
      <div className="lab-result" role="status">
        {picks.length === 2
          ? <><strong>Recommended · {recommendation}</strong><p>Signals used: {tech} Tech and {2 - tech} Art picks.</p></>
          : <p>Choose two videos to see a recommendation. {picks.length} of 2 selected.</p>}
      </div>
    </div>
  );
}

const examples = [
  { stripes: 2, label: "Circle" },
  { stripes: 7, label: "Square" },
];

function Classify({ onInteract }: { onInteract: () => void }) {
  const [stripes, setStripes] = useState(5);
  const [added, setAdded] = useState(false);
  const training = added ? [...examples, { stripes: 4, label: "Circle" }] : examples;
  const closest = Math.min(...training.map((example) => Math.abs(example.stripes - stripes)));
  const matched = training.filter((example) => Math.abs(example.stripes - stripes) === closest);
  const labels = new Set(matched.map((example) => example.label));

  return (
    <div className="demo">
      <ul className="training-set" aria-label="Labeled training examples">
        {training.map((example) => (
          <li key={example.stripes}><strong>{example.label}</strong><span>{example.stripes} stripes</span></li>
        ))}
      </ul>
      <div className="lab-controls">
        <label htmlFor="stripes">Unknown tile · {stripes} stripes</label>
        <input id="stripes" type="range" min={1} max={9} value={stripes} onChange={(event) => setStripes(Number(event.currentTarget.value))} />
        <button type="button" className="secondary-button" aria-pressed={added} onClick={() => { setAdded(!added); onInteract(); }}>
          {added ? "Remove added example" : "Add circle with 4 stripes"}
        </button>
      </div>
      <div className="lab-result" role="status">
        <strong>Prediction · {labels.size > 1 ? "Tie" : matched[0].label}</strong>
        <p>Closest {matched.length === 1 ? "example" : "examples"}: {matched.map((example) => `${example.label} (${example.stripes} stripes)`).join(", ")}. Distance: {closest}.</p>
      </div>
    </div>
  );
}

const models = [
  { label: "Mostly bright images", bright: 96, dim: 48 },
  { label: "Mixed lighting", bright: 92, dim: 88 },
];

function TestModel({ onInteract }: { onInteract: () => void }) {
  const [selected, setSelected] = useState(0);
  const model = models[selected];
  const scores = [
    { label: "Bright light", value: model.bright },
    { label: "Low light", value: model.dim },
  ];

  return (
    <div className="demo">
      <div className="lab-options" role="group" aria-label="Training sets">
        {models.map(({ label }, index) => (
          <button type="button" className="lab-option" aria-pressed={selected === index} key={label}
            onClick={() => { setSelected(index); if (index === 1) onInteract(); }}>
            {label}
          </button>
        ))}
      </div>
      <div className="lab-result model-scores" role="status">
        {scores.map(({ label, value }) => (
          <div className="model-score" key={label}>
            <span>{label}</span><progress value={value} max={100} aria-label={label} /><strong>{value}%</strong>
          </div>
        ))}
        <p>Overall accuracy: {(model.bright + model.dim) / 2}%</p>
      </div>
    </div>
  );
}

const demos = { recommend: Recommend, classify: Classify, test: TestModel };

export default function LessonDemo({ name, onInteract }: { name: LessonContent["demo"]; onInteract: () => void }) {
  const Demo = demos[name];
  return <Demo onInteract={onInteract} />;
}
