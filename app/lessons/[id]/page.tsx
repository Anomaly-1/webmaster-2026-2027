import { notFound, redirect } from "next/navigation";
import { lessonHref, playableLessons, previousLessons } from "../../course";
import { lessonContent } from "../../lesson-content";
import LessonPlayer from "../lesson-player";

export function generateStaticParams() {
  return playableLessons.map(({ id }) => ({ id }));
}

export default async function LessonPage({ params }: PageProps<"/lessons/[id]">) {
  const { id } = await params;
  const replacement = previousLessons.get(id);
  if (replacement) redirect(lessonHref(replacement));
  const index = playableLessons.findIndex((lesson) => lesson.id === id);
  const lesson = playableLessons[index];
  const content = lessonContent[id];

  if (!lesson || !content) notFound();

  return <LessonPlayer key={id} lesson={lesson} content={content} next={playableLessons[index + 1]} />;
}
