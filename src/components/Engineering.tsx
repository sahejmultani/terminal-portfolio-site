import { projects } from "../projects";

export default function Engineering({
  project,
}: {
  project: (typeof projects)[number];
}) {
  const notes = project.notes;
  return (
    <>
      {notes && (
        <div className="notes">
          {Object.entries(notes).map(([label, text]) => (
            <p key={label}>
              <strong>{label}</strong> {text}
            </p>
          ))}
        </div>
      )}
      <h4 style={{ marginTop: "1rem" }}>Key Features</h4>
      <ul>
        {project.features.map((feature) => (
          <li key={feature}>{feature}</li>
        ))}
      </ul>
      {project.demo && (
        <a href={project.demo} target="_blank" rel="noreferrer">
          Watch demo ↗
        </a>
      )}
    </>
  );
}
