import { useContext } from "react";
import { projects } from "../../projects";
import {
  Directory,
  ProjectContainer,
  ProjectDesc,
  ProjectsIntro,
  ProjectTitle,
} from "../styles/Projects.styled";
import { termContext } from "../Terminal";
import Usage from "../Usage";

type Project = (typeof projects)[number];

const ProjectDetails = ({ project }: { project: Project }) => (
  <ProjectContainer>
    <ProjectDesc>{project.desc}</ProjectDesc>
    <ProjectDesc>
      <strong>Tech stack</strong> · {project.stack}
    </ProjectDesc>
    <ul>
      {project.features.map(feature => <li key={feature}>{feature}</li>)}
    </ul>
    {project.demo && (
      <a href={project.demo} target="_blank" rel="noopener noreferrer">
        Watch demo
      </a>
    )}
  </ProjectContainer>
);

const Projects = () => {
  const { arg } = useContext(termContext);
  if (arg.length) {
    const project = projects.find(({ id }) => String(id) === arg[1]);
    if (!project || arg[0] !== "go" || arg.length !== 2)
      return <Usage cmd="projects" />;

    return (
      <div data-testid="projects">
        <ProjectTitle>{project.id}. {project.title}</ProjectTitle>
        <ProjectDetails project={project} />
      </div>
    );
  }

  return (
    <Directory data-testid="projects">
      <ProjectsIntro>
        Select a project or type <strong>projects go 1</strong> for details.
      </ProjectsIntro>
      {projects.map(project => (
        <details key={project.id}>
          <summary>
            <span>{String(project.id).padStart(2, "0")}</span>
            <strong>{project.title.split(" – ")[0]}</strong>
            <small>{project.category}</small>
          </summary>
          <ProjectDetails project={project} />
        </details>
      ))}
    </Directory>
  );
};

export default Projects;
