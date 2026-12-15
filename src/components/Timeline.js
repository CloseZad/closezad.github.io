import React, { useState, memo } from "react";
import "./Timeline.css";
import tekvisionLogo from "../images/logos/tekvision.webp";

const EVENTS = [
  {
    id: 1,
    label: "Mollymawk Software",
    logo: "https://media.licdn.com/dms/image/v2/C4D0BAQFWtQFiXwugIg/company-logo_200_200/company-logo_200_200/0/1651645378073/soaringtasks_logo?e=2147483647&v=beta&t=B6tDs_cvOdBDoa_9cRATDter7i85OxzQONkJp6Cy9iY",
    title: "Fullstack Developer",
    period: "Jan 2022 — Apr 2022",
    description:
      "My first co-op experience as a Fullstack developer at a startup called Mollymawk Software. Worked on web applications and built fully fledged features using modern technologies (such as the Serverless Stack) and gained valuable experience in startup environments.",
  },
  {
    id: 2,
    label: "BlackBerry",
    logo: "https://brandlogos.net/wp-content/uploads/2015/11/bbm_blackberry_messenger-logo_brandlogos.net_ykp1f-512x512.png",
    title: "SDET & Fullstack Developer",
    period: "Sep 2022 - Apr 2023, Sep 2023 - Dec 2023",
    description:
      "Worked at BlackBerry in two different roles: first 8 months as a Software Development Engineer in Test (SDET), then returned as a Fullstack Developer. Gained extensive experience in both testing methodologies and full-stack development.",
  },
  {
    id: 3,
    label: "Clearpath Robotics",
    logo: "https://www.clearpathrobotics.com/wp-content/uploads/2016/04/Clearpath-logo-1080x700.jpg",
    title: "Software Test Engineer",
    period: "May 2024 - Aug 2024",
    description:
      "Worked at Clearpath Robotics for their Otto Motors division as a Software Test Engineer. Focused on creating automation testing for software such as OTTO-App (direct controller for the OTTO robots) and OTTO Fleet-Manager (large-scale directing system to control fleets of robots).",
  },
  {
    id: 4,
    label: "Blair Health",
    logo: "https://femtech.ca/wp-content/uploads/2025/05/Blair-Health-1.webp",
    title: "Software Developer",
    period: "Jan 2025 - Apr 2025",
    description:
      "Probably the hardest I've committed and worked, building Blair Health's platform from scratch. Worked with some entrepreneurial and software lead royalty, and one of the top 5 OBGYNs of the continent. Working alongside one other student, we defined the stack, built the app from scratch, and tested with real patients in some of the fastest turnaround times possible.",
  },
  {
    id: 5,
    label: "Varicent",
    logo: "https://s8-recruiting.cdn.greenhouse.io/external_greenhouse_job_boards/logos/400/250/200/original/V-Screen-Blue.png?1724790892",
    title: "Software Developer",
    period: "Jan 2026 - Apr 2026",
    description: "SAAS sales planning software development.",
  },
  {
    id: 6,
    label: "TEKVision Technologies Inc",
    logo: tekvisionLogo,
    logoVariant: "light-contain",
    title: "Software Engineer, AI & Automation",
    period: "Sep 2026 - Dec 2026 • Waterloo, ON",
    description:
      "Focused on applied AI, semantic retrieval, and workflow automation for enterprise IVR and engineering teams.",
    highlights: [
      "Engineered a semantic retrieval pipeline using vector embeddings and LLM APIs to extract complex IVR requirements from FlowAX/FlowCX documents.",
      "Developed a GitHub-to-Teams PR workflow bot with AI developer assistance, reducing manual approval coordination by 60%.",
      "Built an automated test generation system leveraging large language models to process prepared document evidence, significantly reducing manual test creation overhead.",
    ],
  },
];

function Timeline() {
  const [selectedEvent, setSelectedEvent] = useState(null);

  const toggleEvent = (event) => {
    setSelectedEvent((prev) => (prev?.id === event.id ? null : event));
  };

  return (
    <div className="timeline-container">
      <h1 className="timeline-title">My Career Journey</h1>
      <p className="timeline-subtitle">
        Arranged by Company, not by specific internship (multiple at a company
        can exist). I have had a total of 8 terms of co-op. This ain't my first
        rodeo nor my 7th.
      </p>

      {/* Mobile Timeline - Vertical List */}
      <div className="timeline-mobile-list">
        {EVENTS.map((event) => {
          const isSelected = selectedEvent?.id === event.id;
          return (
            <button
              type="button"
              key={event.id}
              onClick={() => toggleEvent(event)}
              className={`timeline-mobile-item${isSelected ? " active" : ""}`}
              aria-pressed={isSelected}
            >
              <img
                src={event.logo}
                alt={event.label}
                width="60"
                height="60"
                loading="lazy"
                decoding="async"
                className={`timeline-logo${
                  event.logoVariant === "light-contain"
                    ? " timeline-logo--light-contain"
                    : ""
                }`}
              />
              <div className="timeline-mobile-content">
                <div className="timeline-mobile-title">{event.title}</div>
                <div className="timeline-mobile-period">{event.period}</div>
                <div className="timeline-mobile-company">{event.label}</div>
              </div>
            </button>
          );
        })}
      </div>

      {/* Desktop Timeline - Horizontal */}
      <div className="timeline-desktop">
        <div className="timeline-line" aria-hidden="true" />
        {EVENTS.map((event) => {
          const isSelected = selectedEvent?.id === event.id;
          return (
            <button
              type="button"
              key={event.id}
              onClick={() => toggleEvent(event)}
              className={`timeline-item${isSelected ? " active" : ""}`}
              aria-label={`${event.title} at ${event.label}`}
              aria-pressed={isSelected}
              title={`${event.label} (${event.period})`}
            >
              <img
                src={event.logo}
                alt={event.label}
                width="60"
                height="60"
                loading="lazy"
                decoding="async"
                className={`timeline-logo${
                  event.logoVariant === "light-contain"
                    ? " timeline-logo--light-contain"
                    : ""
                }`}
              />
            </button>
          );
        })}
      </div>

      {/* Selected event details */}
      {selectedEvent ? (
        <div className="timeline-selected-card">
          <div className="timeline-selected-header">
            <div className="timeline-selected-title">
              {selectedEvent.title} at {selectedEvent.label}
            </div>
            <div className="timeline-selected-period">
              {selectedEvent.period}
            </div>
          </div>
          <p className="timeline-selected-description">
            {selectedEvent.description}
          </p>
          {selectedEvent.highlights && (
            <ul className="timeline-highlights">
              {selectedEvent.highlights.map((item, idx) => (
                <li key={idx}>{item}</li>
              ))}
            </ul>
          )}
        </div>
      ) : (
        <div className="timeline-prompt">
          Select any position to learn more about my experience!
        </div>
      )}
    </div>
  );
}

export default memo(Timeline);
