import { AboutWrapper, HighlightAlt, HighlightSpan } from "../styles/About.styled";

const About = ({ gui = false }) => (
  <AboutWrapper data-testid="about">
    <p>
      Hi, my name is <HighlightSpan>Sahej Multani</HighlightSpan>!
    </p>
    <p>
      I'm a software engineer and a <HighlightAlt>Computer Engineering</HighlightAlt>{" "}
      graduate from Western University (Class of 2025) who enjoys building
      products from the ground up. My interests span full-stack development,
      backend systems, embedded software, data engineering, and AI-powered
      applications.
    </p>
    <p>
      I'm naturally curious and learn best by building. From developing a native
      iOS rewards platform that connects local businesses with their communities
      to programming autonomous drones and simulating vehicle communication
      systems in C++, I enjoy exploring the intersection of software and
      hardware. I also leverage AI development tools to accelerate prototyping
      and improve my development workflow.
    </p>
    <p>
      I enjoy collaborating with others and taking ownership of projects from
      concept to completion. I'm always looking for opportunities to challenge
      myself, explore new technologies, and grow as an engineer.
    </p>
    <p>
      Outside of technology, you'll usually find me playing basketball,
      volleyball, or chess, listening to music, or practicing Bhangra. I also
      love coffee enough that I gave it its own{" "}
      <HighlightSpan>coffee</HighlightSpan> command in the terminal.
    </p>
    <p>
      I'm a <HighlightAlt>Canadian citizen</HighlightAlt> open to opportunities
      across <HighlightAlt>Canada and the United States</HighlightAlt>.
    </p>
    {!gui && <p>
      Thanks for stopping by! Feel free to reach out using the{" "}
      <HighlightSpan>email</HighlightSpan> or <HighlightSpan>socials</HighlightSpan>{" "}
      command.
    </p>}
  </AboutWrapper>
);

export default About;
