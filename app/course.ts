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
    title: "Understand",
    description: "Explore how AI works and where its predictions can go wrong.",
    lessons: [
      {
        id: "what-is-ai",
        title: "What is AI?",
        description: "Change the signals that shape a recommendation.",
        available: true,
      },
      {
        id: "learning-from-data",
        title: "How AI learns",
        description: "Classify a new object using labeled examples.",
        available: true,
      },
      {
        id: "when-ai-gets-it-wrong",
        title: "When AI gets it wrong",
        description: "Compare the accuracy of a model across two test conditions.",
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
      { id: "spot-the-bias", title: "Spot the bias", description: "Ask whose perspective a system might miss." },
      { id: "protect-your-data", title: "Protect your data", description: "Know what to keep out of an AI tool." },
    ],
  },
];

export const playableLessons = course.flatMap((module) =>
  module.lessons.filter((lesson) => lesson.available),
);
export const lessonXp = 20;

export function lessonHref(id: string) {
  return `/lessons/${id}`;
}
