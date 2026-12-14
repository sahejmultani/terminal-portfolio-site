import { useContext } from "react";
import { projects } from "../../projects";
import { isArgInvalid } from "../../utils/funcs";
import {
  ProjectContainer,
  ProjectDesc,
  ProjectsIntro,
  ProjectTitle,
} from "../styles/Projects.styled";
import { termContext } from "../Terminal";
import Usage from "../Usage";

const Projects: React.FC = () => {
  const { arg } = useContext(termContext);
  const ids = projects.map((project) => String(project.id));
  if (arg.length && isArgInvalid(arg, "go", ids)) {
    return <Usage cmd="projects" />;
  }

  const visibleProjects = arg.length
    ? projects.filter((project) => project.id === Number(arg[1]))
    : projects;

  return (
    <div data-testid="projects">
      {!arg.length && (
        <ProjectsIntro>
          Selected projects · Type <strong>projects go 1</strong> to view one
          project.
        </ProjectsIntro>
      )}

      {visibleProjects.map(({ id, title, desc, stack, features, demo }) => (
        <ProjectContainer key={id}>
          <ProjectTitle>{`${id}. ${title}`}</ProjectTitle>

          <ProjectDesc>{desc}</ProjectDesc>
          <ProjectDesc>
            <strong>Tech stack</strong> · {stack}
          </ProjectDesc>

          {demo && (
            <p>
              <a href={demo} target="_blank" rel="noopener noreferrer">
                🎥 Watch Demo
              </a>
            </p>
          )}

          {features.length > 0 && (
            <ul>
              {features.map((feature, index) => (
                <li key={index}>{feature}</li>
              ))}
            </ul>
          )}
        </ProjectContainer>
      ))}
    </div>
  );
};

export default Projects;
