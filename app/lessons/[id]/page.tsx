import { notFound } from "next/navigation";
import { playableLessons } from "../../course";
import { lessonContent } from "../../lesson-content";
import LessonPlayer from "../lesson-player";

export function generateStaticParams() {
  return playableLessons.map(({ id }) => ({ id }));
}

export default async function LessonPage({ params }: PageProps<"/lessons/[id]">) {
  const { id } = await params;
  const index = playableLessons.findIndex((lesson) => lesson.id === id);
  const lesson = playableLessons[index];
  const content = lessonContent[id];

  if (!lesson || !content) notFound();

  return <LessonPlayer key={id} lesson={lesson} content={content} next={playableLessons[index + 1]} />;
}
