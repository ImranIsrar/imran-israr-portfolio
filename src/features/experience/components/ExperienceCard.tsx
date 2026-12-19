import type { ExperienceEntry } from "../types";

export function ExperienceCard({ entry }: { entry: ExperienceEntry }) {
  return (
    <article className="exp-card">
      <span className="date">{entry.date}</span>
      <h3>{entry.role}</h3>
      <span className="company">{entry.company}</span>
      <p>{entry.text}</p>
    </article>
  );
}
