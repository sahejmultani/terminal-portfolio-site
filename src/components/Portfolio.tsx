import { useEffect, useRef, useState } from "react";
import styled from "styled-components";
import { projects } from "../projects";
import { groups } from "./commands/Skills";
import { eduBg } from "./commands/Experience";
import { socials } from "./commands/Socials";
import { fileURL } from "./commands/Resume";
import { email } from "./commands/Email";
import About from "./commands/About";
import Landscape from "./Landscape";
import "./portfolio.css";

export const ModeButton = styled.button`
  background: transparent;
  color: ${({ theme }) => theme.colors.primary};
  border: 1px solid currentColor;
  font: 600 13px "IBM Plex Mono", monospace;
  border-radius: 7px;
  padding: 10px 14px;
  cursor: pointer;
  &:hover {
    background: color-mix(in srgb, currentColor 10%, transparent);
  }
`;

const Page = styled.div`
  --bg: ${({ theme }) => theme.colors.body};
  --ink: ${({ theme }) => theme.colors.text[100]};
  --accent: ${({ theme }) => theme.colors.primary};
  --muted: ${({ theme }) => theme.colors.text[200]};
`;

const sections = ["Projects", "Experience", "Skills", "About", "Contact"];

function Heading({ name }: { name: string }) {
  return (
    <h2>
      <span>0{sections.indexOf(name) + 1} /</span> {name}
    </h2>
  );
}

const featured = projects
  .filter(project => project.featuredOrder !== undefined)
  .sort((a, b) => a.featuredOrder! - b.featuredOrder!);
const allProjects = [...featured, ...projects.filter(project => !project.featuredOrder)];

function Work() {
  const [all, setAll] = useState(false);
  return (
    <section id="projects">
      <div className="heading">
        <Heading name="Projects" />
        <button aria-expanded={all} onClick={() => setAll(!all)}>
          {all ? "Show featured ↑" : `All ${projects.length} projects ↓`}
        </button>
      </div>
      <div className="cards">
        {(all ? allProjects : featured).map((project) => (
          <article key={project.id}>
            <small>{project.category}</small>
            <h3>{project.title.split(" – ")[0]}</h3>
            <p>{project.desc}</p>
            <div className="tags">
              {project.stack.split(", ").map((tool) => (
                <span key={tool}>{tool}</span>
              ))}
            </div>
            <details>
              <summary>Engineering details</summary>
              <ul>
                {project.features.map((f) => (
                  <li key={f}>{f}</li>
                ))}
              </ul>
              {project.demo && (
                <a href={project.demo} target="_blank" rel="noreferrer">
                  Watch demo ↗
                </a>
              )}
            </details>
          </article>
        ))}
      </div>
    </section>
  );
}

export default function Portfolio({ onTerminal }: { onTerminal: () => void }) {
  const top = useRef<HTMLDivElement>(null);
  useEffect(() => {
    top.current?.focus({ preventScroll: true });
    document.getElementById(location.hash.slice(1))?.scrollIntoView();
  }, []);
  return (
    <Page className="portfolio" ref={top} tabIndex={-1} id="home">
      <header>
        <div className="bar">
          <a href="#home" className="logo" aria-label="Sahej Multani home">
            SM<span>_</span>
          </a>
          <nav>
            {sections.map((name) => (
              <a key={name} href={"#" + name.toLowerCase()}>
                {name}
              </a>
            ))}
          </nav>
          <ModeButton onClick={onTerminal}>&gt;_ Terminal</ModeButton>
        </div>
      </header>
      <main>
        <div className="hero">
          <div>
            <small className="status">
              Open to roles in Canada &amp; the US
            </small>
            <h1>
              Sahej Multani<span>.</span>
            </h1>
            <h3>Software Engineer</h3>
            <p>
              I build full-stack web apps, native iOS experiences, and embedded
              systems that connect software to hardware.
            </p>
            <div className="actions">
              <a className="primary" href="#projects">
                View projects ↓
              </a>
              <a href={fileURL} target="_blank" rel="noreferrer">
                Resume ↗
              </a>
            </div>
          </div>
          <Landscape />
        </div>
        <Work />
        <section id="experience">
          <Heading name="Experience" />
          {eduBg.map(({ title, position, info }) => {
            const [role, dates] = position.split(" | ");
            const [company, place] = title.split(": ");
            return (
              <details className="job" key={title}>
                <summary>
                  <small>{dates.replace("~", "–")}</small>
                  <div>
                    <h3>{company}</h3>
                    {role} · {place}
                  </div>
                </summary>
                <ul>
                  {info.map((line) => (
                    <li key={line}>{line}</li>
                  ))}
                </ul>
              </details>
            );
          })}
        </section>
        <section id="skills">
          <Heading name="Skills" />
          <dl>
            {Object.entries(groups).map(([name, values]) => (
              <div key={name}>
                <dt>{name}</dt>
                <dd>{values}</dd>
              </div>
            ))}
          </dl>
        </section>
        <section id="about">
          <Heading name="About" />
          <About gui />
        </section>
        <section id="contact">
          <Heading name="Contact" />
          <a className="mail" href={"mailto:" + email}>
            {email} ↗
          </a>
          <div className="actions">
            {socials.map((s) => (
              <a key={s.id} href={s.url} target="_blank" rel="noreferrer">
                {s.title} ↗
              </a>
            ))}
            <a href="#home">Back to top ↑</a>
          </div>
        </section>
      </main>
    </Page>
  );
}
