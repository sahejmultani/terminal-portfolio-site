import Engineering from "./Engineering";
import { useContext } from "react";
import { themeContext } from "../App";
import themes from "./styles/themes";
import { useTheme } from "styled-components";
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
  .filter((project) => project.featuredOrder !== undefined)
  .sort((a, b) => a.featuredOrder! - b.featuredOrder!);
const allProjects = [
  ...featured,
  ...projects.filter((project) => !project.featuredOrder),
];

const filters = [
  "Featured",
  "All",
  ...new Set(projects.flatMap((p) => p.disciplines)),
];
const icons: Record<string, string> = {
  Mobile: "M7 2h10v20H7z M11 19h2",
  Embedded:
    "M5 5h14v14H5z M9 9h6v6H9z M9 2v3m6-3v3M9 19v3m6-3v3M2 9h3m-3 6h3M19 9h3m-3 6h3",
  "Full Stack": "M2 7l10-5 10 5-10 5z M2 12l10 5 10-5 M2 17l10 5 10-5",
  Web: "M2 4h20v16H2z M2 9h20 M5 6.5h1m2 0h1",
  Systems: "M2 3h20v18H2z M6 8l4 4-4 4m6 0h6",
  "Data & AI": "M3 21V3 M3 21h19 M8 16v-5m5 5V5m5 11V8",
};
function Work() {
  const [filter, setFilter] = useState("Featured");
  const visible =
    filter === "Featured"
      ? featured
      : filter === "All"
      ? allProjects
      : allProjects.filter((p) => p.disciplines.includes(filter));
  return (
    <section id="projects">
      <div className="heading">
        <Heading name="Projects" />
        <small aria-live="polite">
          {visible.length} of {projects.length}
        </small>
      </div>
      <div role="group" aria-label="Filter projects" className="filters">
        {filters.map((name) => (
          <button
            key={name}
            aria-pressed={filter === name}
            onClick={() => setFilter(name)}
          >
            {name === "All" ? `All ${projects.length} projects` : name}
          </button>
        ))}
      </div>
      <div className="cards">
        {visible.map((project) => (
          <article key={project.id}>
            <small className="category">
              <svg
                aria-hidden="true"
                width="22"
                height="22"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.6"
                strokeLinejoin="round"
              >
                <path d={icons[project.disciplines[0]]} />
              </svg>
              {project.category}
            </small>
            <h3>{project.title.split(" – ")[0]}</h3>
            <p>{project.desc}</p>
            <div className="tags">
              {project.stack.split(", ").map((tool) => (
                <span key={tool}>{tool}</span>
              ))}
            </div>
            <details>
              <summary>Engineering details</summary>
              <Engineering project={project} />
            </details>
          </article>
        ))}
      </div>
    </section>
  );
}

export default function Portfolio({ onTerminal }: { onTerminal: () => void }) {
  const switchTheme = useContext(themeContext);
  const light = useTheme().name === "light";
  const [copy, setCopy] = useState("Copy email");
  const [active, setActive] = useState("");
  useEffect(() => {
    const update = () => {
      const height = document.documentElement.scrollHeight - window.innerHeight;
      const end = height > 0 && window.scrollY >= height - 2;
      setActive(
        end
          ? "Contact"
          : sections
              .filter(
                (name) =>
                  (document
                    .getElementById(name.toLowerCase())
                    ?.getBoundingClientRect().top ?? Infinity) <= 125
              )
              .pop() ?? ""
      );
    };
    update();
    window.addEventListener("scroll", update, { passive: true });
    window.addEventListener("resize", update);
    return () => {
      window.removeEventListener("scroll", update);
      window.removeEventListener("resize", update);
    };
  }, []);
  useEffect(() => {
    if (copy === "Copy email") return;
    const timer = setTimeout(() => setCopy("Copy email"), 3000);
    return () => clearTimeout(timer);
  }, [copy]);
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
              <a
                key={name}
                aria-current={active === name ? "location" : undefined}
                href={"#" + name.toLowerCase()}
              >
                {name}
              </a>
            ))}
          </nav>
          <div className="controls">
            <ModeButton
              aria-label={light ? "Use dark theme" : "Use light theme"}
              onClick={() => switchTheme?.(light ? themes.dark : themes.light)}
            >
              {light ? "☾" : "☀"}
            </ModeButton>
            <ModeButton onClick={onTerminal}>&gt;_ Terminal</ModeButton>
          </div>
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
              I build full-stack web apps, native iOS apps, and embedded systems.
              I also provide data analysis and engineering solutions that help
              teams turn raw data into reliable reports and make informed decisions.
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
            <ModeButton
              aria-live="polite"
              onClick={async () => {
                try {
                  await navigator.clipboard.writeText(email);
                  setCopy("Copied ✓");
                } catch {
                  setCopy("Select the address to copy");
                }
              }}
            >
              {copy}
            </ModeButton>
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
