export type LessonContent = {
  concept: string;
  explanation: string;
  demo: "media" | "claims" | "bias";
  demoTitle: string;
  demoInstruction: string;
  question: string;
  scenario: string;
  choices: string[];
  correct: number;
  hint: string;
  feedback: string;
  takeaway: string;
};

export const lessonContent: Record<string, LessonContent> = {
  "real-or-artificial": {
    concept: "Would you share this photo?",
    explanation: "A friend sends a picture of a missing cat. The fur, eyes and shadows look convincing. Can you tell whether a camera captured it?\nGenerative AI can create images, text and video from a prompt. Strange details can give you a reason to investigate. A record of who made the file and how is stronger evidence.",
    demo: "media",
    demoTitle: "Camera or AI?",
    demoInstruction: "Study each portrait and make a prediction. Then read the source note. What evidence would change your mind?",
    question: "Would you repost the clip?",
    scenario: "A cropped video appears to show your principal canceling exams. The voice sounds right, but the post has no date or link. What’s your first move?",
    choices: [
      "Repost it because the voice sounds familiar.",
      "Find the full recording and check the school’s official announcement.",
      "Call it AI-generated because the mouth looks blurry.",
    ],
    correct: 1,
    hint: "Compression can blur a real video. Even genuine footage can be old or cut short. Where could you verify the announcement?",
    feedback: "The original recording supplies context. A current school notice can confirm whether exams really changed.",
    takeaway: "Before sharing, trace the post to its creator, check the date and compare it with another reliable source. If you can’t verify it, pause. A real photo can still carry a false caption.",
  },
  "fact-or-hallucination": {
    concept: "The bus leaves at six. Or does it?",
    explanation: "You ask a chatbot to summarize a school notice. It gives you a room, a time and a ride home. You can only find two of those details in the notice.\nAn AI hallucination is a plausible-sounding detail a model invents. Check each claim on its own. A correct time can sit right next to a made-up bus schedule.",
    demo: "claims",
    demoTitle: "Edit the chatbot’s summary.",
    demoInstruction: "Compare each sentence with the fictional school notice. Decide whether the notice supports it, contradicts it, or leaves it open.",
    scenario: "The chatbot says the library will stream the event. Its link opens the same notice you just checked, which says nothing about a stream.",
    question: "What can you publish?",
    choices: [
      "“Streaming is unconfirmed. Ask the organizer before relying on it.”",
      "“There’s no stream.” The notice would have mentioned it.",
      "“Watch online.” The chatbot included a real link.",
    ],
    correct: 0,
    hint: "A source can be genuine and still say nothing about a particular claim. What do you actually know?",
    feedback: "You kept the uncertainty visible. A follow-up with the organizer could settle the question.",
    takeaway: "Break an AI answer into claims. Open the cited sources and locate the passage that supports each one. Correct contradictions and label missing information as unverified.",
  },
  "identifying-bias": {
    concept: "Who got to vote?",
    explanation: "An AI summary says most students want a new gaming lounge. The survey went out through the esports club first. Would you spend the school budget on that headline?\nSelection bias happens when some voices have a better chance of being included. A summary can report the numbers accurately and still mislead readers about the whole school.",
    demo: "bias",
    demoTitle: "Change the sample.",
    demoInstruction: "In this simulation, 80% of club members and 20% of other students want the lounge. Change who gets surveyed. Can you reverse the majority without changing anyone’s opinion?",
    question: "Which headline is fair?",
    scenario: "A chatbot summarizes a new poll. Of 100 volunteers at a robotics meeting, 78 want longer lab hours. No other students were surveyed.",
    choices: [
      "“78% of the school wants longer lab hours.”",
      "“Only robotics students want longer lab hours.”",
      "“78 of 100 volunteers at the robotics meeting want longer lab hours.”",
    ],
    correct: 2,
    hint: "Who answered the poll? A fair headline should describe those people and avoid guessing what everyone else thinks.",
    feedback: "That headline names the sample and reports the count. You’d need a broader survey to describe the school.",
    takeaway: "Ask who was included, whose views are missing and whether the claim goes beyond the data. Before making a schoolwide decision, sample students across grades and groups.",
  },
};
