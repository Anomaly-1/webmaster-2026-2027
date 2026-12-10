import { CourseNavigation, Icon } from "../course-navigation";
import "./references.css";

export const metadata = { title: "References | Neura" };

const documents = [
  { title: "Student Copyright Checklist", pdf: "copyright_checklist.pdf" },
  { title: "Work Log", pdf: "work_log.pdf" },
  { title: "Works Cited", pdf: "works_cited.pdf" },
  { title: "Future Plans", pdf: "future_plans.pdf" },
];

export default function References() {
  return (
    <div className="path-page">
      <CourseNavigation references />
      <main className="references-page">
        <h1>References</h1>
        <p>Sources, copyright information, and project records for Neura.</p>
        <section aria-labelledby="documentation">
          <h2 id="documentation">Project documentation</h2>
          <div className="document-panel">
            <ul>
              {documents.map(({ title, pdf }) => (
                <li key={title}>
                  <a href={`/references/${pdf}`} download>
                    <Icon name="download" />
                    <span>{title}<small>Download PDF</small></span>
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </section>
        <section aria-labelledby="credits">
          <h2 id="credits">Lesson image credits</h2>
          <div className="document-panel">
            <p>
              <a href="https://commons.wikimedia.org/wiki/File:Cat03.jpg">Cat03.jpg</a> by Fir0002/Flagstaffotos
              {" "}(<a href="https://creativecommons.org/licenses/by-nc/3.0/">CC BY-NC 3.0</a>), cropped for display.
              The companion cat portrait was generated with OpenAI’s image tool for this exercise.
            </p>
          </div>
        </section>
        <footer>Neura · TSA Webmaster 2026–27</footer>
      </main>
    </div>
  );
}
