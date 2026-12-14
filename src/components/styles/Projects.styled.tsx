import styled from "styled-components";

export const ProjectContainer = styled.div`
  margin-top: 0.5rem;
  max-width: 72ch;
  margin-bottom: 1.75rem;
  line-height: 1.5;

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
