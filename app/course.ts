export type LessonSummary = {
  id: string;
  title: string;
  description: string;
  available?: true;
};

type CourseModule = {
  id: string;
  title: string;
  description: string;
  lessons: LessonSummary[];
};

export const course: CourseModule[] = [
  {
    id: "understand",
    title: "Recognizing AI and misinformation",
    description: "Trace media to its source, check AI claims, and spot bias.",
    lessons: [
      {
        id: "real-or-artificial",
        title: "Real or artificial?",
        description: "Inspect two cat portraits and find out how each one was made.",
        available: true,
      },
      {
        id: "fact-or-hallucination",
        title: "Fact or hallucination?",
        description: "Check an AI summary against the original school announcement.",
        available: true,
      },
      {
        id: "identifying-bias",
        title: "Spot the bias",
        description: "Change who gets surveyed and see how a headline can mislead.",
        available: true,
      },
    ],
  },
  {
    id: "apply",
    title: "Apply",
    description: "Use AI tools with a clear goal and check what they give you.",
    lessons: [
      { id: "write-a-prompt", title: "Write a better prompt", description: "Give a tool useful instructions and context." },
      { id: "check-an-answer", title: "Check an AI answer", description: "Verify a claim before you use it." },
      { id: "choose-a-tool", title: "Choose the right tool", description: "Match a tool to the task." },
    ],
  },
  {
    id: "decide",
    title: "Decide",
    description: "Make responsible choices about where and how to use AI.",
    lessons: [
      { id: "ai-and-schoolwork", title: "AI and schoolwork", description: "Decide when AI fits the rules of an assignment." },
      { id: "spot-the-bias", title: "Fair decisions", description: "Evaluate how an automated decision affects different people." },
      { id: "protect-your-data", title: "Protect your data", description: "Know what to keep out of an AI tool." },
    ],
  },
];

export const playableLessons = course.flatMap((module) =>
  module.lessons.filter((lesson) => lesson.available),
);
export const previousLessons = new Map([
  ["what-is-ai", "real-or-artificial"],
  ["learning-from-data", "fact-or-hallucination"],
  ["when-ai-gets-it-wrong", "identifying-bias"],
]);

export const lessonXp = 20;

export function lessonHref(id: string) {
  return `/lessons/${id}`;
}
