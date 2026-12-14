import { useContext } from "react";
import _ from "lodash";
import { termContext } from "../Terminal";
import { EduIntro, EduList } from "../styles/Education.styled";
import { Wrapper } from "../styles/Output.styled";

const Experience: React.FC = () => {
  
  const { history, rerender } = useContext(termContext);

  // Example of using current command in future
  // const currentCommand = _.split(history[0], " ");
  // if (rerender && currentCommand[0] === "gui") {
  //   window.open("", "_blank");
  // }

  return (
    <Wrapper data-testid="education">
      <EduIntro>Here is my academic and professional experience! </EduIntro> 
      {eduBg.map(({ title, position, info }) => (
        <EduList key={title}>
          <div className="title">{title}</div>
          <div className="position">{position}</div>
          {info.length > 0 && (
            <ul className="info">
              {info.map((item, index) => (
                <li key={index}>{item}</li>
              ))}
            </ul>
          )}
        </EduList>
      ))}
    </Wrapper>
  );
};

export const eduBg = [
  {
title: "Cogeco Connexion: Burlington, ON",
position: "Coordinator, Residential Bulk Clients (Data & Analytics) | Jan 2026 ~ Present",
info: [
"Built SQL workflows in Google BigQuery to join and transform millions of customer, billing, and operational records across more than 100 residential properties.",
"Reconciled customer and contract records across BigQuery, Salesforce CRM, and Excel to identify and investigate mismatches.",
"Compared billing and service data with contract terms to flag billing discrepancies, contract exceptions, and gaps in operational processes."
],
},
{
title: "Vosyn: Toronto, ON",
position: "Software Developer - Intern | May 2024 ~ Dec 2024",
info: [
"Optimized user onboarding and authentication by creating modular components using React, JavaScript, and Redux, which facilitated better maintainability, and scalability. This led to more streamlined development processes and faster implementation of new features and improved efficiency by 50%.",
"Integrated and maintained APIs using to ensure seamless interaction between video/audio playback components and external services. Developed and tested endpoints to support data exchange and synchronization, ensuring consistent functionality across various modules and platforms.",
"Designed and optimized database schemas for video, information, and translation storage using SQL, resulting in improved data retrieval performance and streamlined management. Developed efficient queries and indexing strategies to ensure quick access and minimal latency.",
"Built and maintained backend services using Python and Django to automate data processing and synchronization workflows across distributed applications.",
"Developed REST APIs and backend integrations to support secure data movement, transformation, and synchronization between internal systems and third-party services.",
"Collaborated within Agile development teams using Jira and Postman to test APIs, troubleshoot issues, and deliver scalable software solutions aligned with business requirements."
],
},
{
title: "Western Engineering Trillium Hyperloop (Student Club): Western University",
position: "Software Developer - Software Systems | Sept 2021 ~ Oct 2024",
info: [
"Aiding in the development and firmware on processor boards that control pressure flow and gathered data using IAR embedded workbench in C, and developed software that integrates with testing machines on Arduino Uno on order to generate PWM modulations",
"Engineered embedded C firmware and Arduino-based testing integrations to improve pressure control accuracy, achieving PWM modulation with less than 2% error.",
"Collaborated with multidisciplinary engineering teams to troubleshoot hardware and software integration challenges using serial debugging and oscilloscope measurements.",
"Supported testing, validation, and data collection processes for subsystem performance and reliability improvements."
],
},
];

export default Experience;
