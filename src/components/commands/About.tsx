import { AboutWrapper, HighlightSpan } from "../styles/About.styled";

const About = () => (
  <AboutWrapper data-testid="about">
    <p>
      I’m <HighlightSpan>Sahej Multani</HighlightSpan>, a software engineer and
      2025 Computer Engineering graduate from Western University.
    </p>
    <p>
      I like building both sides of a product. For Anthara Rewards, I built
      the iPhone app people use to discover local offers and the API that
      keeps their favorites in sync. I also enjoy working close to hardware,
      from simulating vehicle networks in C++ to programming a drone to survey
      soybean fields.
    </p>
    <p>
      Outside of work, I play chess, volleyball, and basketball, listen to
      music, and practice Bhangra.
    </p>
    <p>
      I’m open to roles across Canada and the United States. Type{" "}
      <HighlightSpan>email</HighlightSpan> or <HighlightSpan>socials</HighlightSpan>{" "}
      to get in touch.
    </p>
  </AboutWrapper>
);

export default About;
