import styled from "styled-components";

export const ProjectContainer = styled.div`
  margin-top: 0.5rem;
  max-width: 72ch;
  margin-bottom: 1.75rem;
  line-height: 1.5;

  .notes p { margin-top: 0.75rem; }
  .notes strong { display: block; }

  ul {
    margin: 0.5rem 0 0;
    padding-left: 1.5rem;
  }

  li + li {
    margin-top: 0.375rem;
  }
`;

export const ProjectsIntro = styled.div`
  margin-top: 0.5rem;
  margin-bottom: 1rem;
  line-height: 1.5rem;
`;

export const ProjectTitle = styled.div`
  font-weight: 700;
  margin-bottom: 0.25rem;
`;

export const ProjectDesc = styled.div`
  color: ${({ theme }) => theme.colors?.text[200]};
  text-align: left;
  line-height: 1.5rem;
  margin-top: 0.375rem;
`;

export const Directory = styled.div`
  max-width: 72ch;
  margin-bottom: 1rem;

  summary {
    display: grid;
    grid-template-columns: 3ch 1fr 19ch 2ch;
    align-items: center;
    cursor: pointer;
    padding: 0.5rem 0;
    line-height: 1.4;
    list-style: none;
  }
  summary::-webkit-details-marker { display: none; }
  summary::after {
    content: "+";
    text-align: right;
  }
  details[open] > summary::after { content: "−"; }
  summary span, summary::after { color: ${({ theme }) => theme.colors?.primary}; }
  summary small { color: ${({ theme }) => theme.colors?.text[200]}; }
  summary:hover strong, summary:focus-visible strong { text-decoration: underline; }

  @media (max-width: 620px) {
    summary { grid-template-columns: 3ch 1fr 2ch; }
    summary small { grid-column: 2; grid-row: 2; }
    summary::after { grid-column: 3; grid-row: 1; }
  }
`;
