import styled from "styled-components";

export const groups = {
  "Core Skills":
    "Backend Development, Full-Stack Web Development, Native iOS Development, Embedded Systems, API Design, Database Design, Data Analysis",
  Languages: "C, C++, Python, Java, Ruby, Swift, TypeScript, JavaScript, SQL, Bash",
  "Web & Mobile":
    "React, Next.js, Vue.js, SwiftUI, HTML, CSS, Tailwind CSS, styled-components, Redux, React Context",
  Backend:
    "Node.js, Fastify, Express, FastAPI, Flask, Django, Ruby on Rails, Spring Boot",
  Databases: "PostgreSQL, MySQL, MongoDB, Supabase",
  "Data & Analytics": "Google BigQuery, Power BI, Tableau, Excel, Salesforce CRM",
  "Cloud & DevOps":
    "AWS, Google Cloud (GCP), Docker, Kubernetes, GitHub Actions, Netlify",
  "Embedded & Vision":
    "Embedded C, Arduino, CAN Bus, SpeedyBee, INAV, BN880 GPS, OpenCV",
  "Operating Systems": "Linux, Unix, Windows",
  "Build Tools": "GCC, G++, CMake, Make, Vite, ESLint",
  Testing: "Playwright, Vitest, React Testing Library, Postman",
  "Developer Tools": "Git, GitHub, Xcode, GitHub Copilot, Cursor, Figma, Jira",
};

const SkillList = styled.dl`
  max-width: 94ch;
  margin: 0.5rem 0 1rem;
  line-height: 1.5;
  div {
    display: grid;
    grid-template-columns: 19ch 1fr;
    margin-bottom: 0.5rem;
    @media (max-width: 620px) {
      grid-template-columns: 1fr;
    }
  }
  dt {
    color: ${({ theme }) => theme.colors?.primary};
    font-weight: bold;
  }
`;

const Skills = () => (
  <SkillList data-testid="skills">
    {Object.entries(groups).map(([group, tools]) => (
      <div key={group}>
        <dt>{group}</dt>
        <dd>{tools}</dd>
      </div>
    ))}
  </SkillList>
);

export default Skills;
