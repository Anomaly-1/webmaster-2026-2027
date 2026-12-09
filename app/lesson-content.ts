export type LessonContent = {
  concept: string;
  explanation: string;
  demo: "recommend" | "classify" | "test";
  demoTitle: string;
  demoInstruction: string;
  question: string;
  choices: string[];
  correct: number;
  hint: string;
  feedback: string;
  takeaway: string;
  resource?: { label: string; url: string };
};

export const lessonContent: Record<string, LessonContent> = {
  "what-is-ai": {
    concept: "Who picks your next video?",
    explanation: "Watch two robot videos and your feed starts filling up with gadgets. How did it guess?\nAI systems can learn patterns from examples. A recommender uses signals like your past clicks to predict what you might watch next.",
    demo: "recommend",
    demoTitle: "Change the recommendation",
    demoInstruction: "Pick two videos you’d watch. Then change your picks and see how a simple recommendation rule reacts.",
    question: "What changed the recommendation?",
    choices: [
      "It knew my mood.",
      "It used my video picks as clues.",
      "It picked a video at random.",
    ],
    correct: 1,
    hint: "Watch what changes when you switch your picks. What information can the system actually see?",
    feedback: "Your choices are signals. The system uses them to make a prediction about what you might watch.",
    takeaway: "A recommendation reflects the signals a system uses. It can still miss what you actually want.",
  },
  "learning-from-data": {
    concept: "Which tile is the closest match?",
    explanation: "You have a tile with five stripes. One example has two stripes and the label “Circle.” Another has seven and the label “Square.”\nA nearest-neighbor classifier borrows the label of the closest example. Here, it only compares stripe counts. Seven is closer to five, so it predicts Square.",
    demo: "classify",
    demoTitle: "Try a nearest-neighbor classifier",
    demoInstruction: "Change the unknown tile’s stripe count. Then add a labeled example and see how it changes the prediction at 5 stripes.",
    question: "Why did the prediction change at five stripes?",
    choices: [
      "Four stripes was the closest match.",
      "The newest label always wins.",
      "More examples guarantee a correct answer.",
    ],
    correct: 0,
    hint: "In this demo, compare the distances between the unknown tile and each labeled tile.",
    feedback: "The model predicts from the closest example, so adding a closer tile can change the result.",
    takeaway: "The examples and the features you choose shape what a model can predict.",
    resource: { label: "Try Code.org’s AI for Oceans", url: "https://studio.code.org/courses/oceans/units/1" },
  },
  "when-ai-gets-it-wrong": {
    concept: "Same cat. Different light.",
    explanation: "A camera spots a cat on a rooftop every morning. After sunset, it keeps missing the same cat. What changed?\nA model trained mostly on daytime photos may struggle in the dark. An overall accuracy score can hide that gap.",
    demo: "test",
    demoTitle: "Try a different training set.",
    demoInstruction: "Switch to mixed lighting. Compare how often each model gets it right on two equally sized sets of new photos.",
    question: "How would you test the camera?",
    choices: [
      "Check the overall score alone.",
      "Look at how confident it sounds.",
      "Test new photos in bright and dim light separately.",
    ],
    correct: 2,
    hint: "If the lighting changes, an overall score can hide which test set is causing errors.",
    feedback: "Separate results show how the model performs under each condition.",
    takeaway: "Test a model across the conditions it will face and report where it struggles.",
    resource: { label: "Experiment with Google’s Teachable Machine", url: "https://teachablemachine.withgoogle.com/" },
  },
};
