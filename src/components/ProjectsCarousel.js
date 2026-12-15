import React, { useState, useEffect, useRef, useCallback, memo } from "react";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faChevronLeft } from "@fortawesome/free-solid-svg-icons/faChevronLeft";
import { faChevronRight } from "@fortawesome/free-solid-svg-icons/faChevronRight";
import { faExternalLinkAlt } from "@fortawesome/free-solid-svg-icons/faExternalLinkAlt";
import { faGithub } from "@fortawesome/free-brands-svg-icons/faGithub";
import { faYoutube } from "@fortawesome/free-brands-svg-icons/faYoutube";
import pickupDemoImg from "../images/pickupDemo.webp";
import topSpeedImg from "../images/AssettoCorsa/image2.webp";
import "./ProjectsCarousel.css";

const PROJECTS = [
  {
    id: 1,
    title: "BranchAI",
    description:
      "A Gemini shell with a unique branching feature that allows users to create side chats on specific messages, preventing context pollution by interrupting your stream of thought with closable branches.",
    image:
      "https://raw.githubusercontent.com/CloseZad/BranchAI/refs/heads/main/demo.png",
    githubUrl: "https://github.com/CloseZad/BranchAI",
    liveUrl: "https://closezad.design/BranchAI/",
    technologies: ["React", "TypeScript", "Vite", "Google GenAI SDK"],
  },
  {
    id: 2,
    title: "Spotify-Intelligence",
    description:
      "A work in progress project that uses Spotify's API to analyze and visualize your listening habits. It provides insights into your most played artists, genres, and tracks, as well as personalized recommendations based on your music preferences. Built with React for the frontend and Express for the backend. I need some Claude credits pls.",
    image:
      "https://github.com/CloseZad/Spotify-Intelligence/blob/main/SAI-main.png?raw=true",
    githubUrl: "https://github.com/CloseZad/Spotify-Intelligence",
    liveUrl: "https://closezad.github.io/Spotify-Intelligence/",
    technologies: ["React", "Express", "Spotify API", "Anthropic API"],
  },
  {
    id: 3,
    title: "PickUpTracker",
    description:
      "Pickup Tracker is a mobile-first web app that makes managing pickup games effortless — add teams, track who’s in play, and rotate matches automatically with different rulesets. Built with React, Tailwind, and Express for fast, seamless game management anywhere.",
    image: pickupDemoImg,
    githubUrl: "https://github.com/CloseZad/pickupTracker",
    liveUrl: "https://closezad.github.io/pickupTracker/",
    videoUrl: "https://www.youtube.com/shorts/ztH5-Wmqh4s",
    technologies: ["React", "Tailwind", "Express"],
  },
  {
    id: 4,
    title: "TopSpeedTracker",
    description:
      "A small app (that you can use for yourself) for Assetto Corsa (racing simulator software) that tracks speed in-engine as well as your session's top speed achieved. Supports switching between imperial and metric units.",
    image: topSpeedImg,
    githubUrl: "https://github.com/CloseZad/TopSpeedTracker",
    liveUrl: null,
    videoUrl: "https://youtu.be/hLxgE1tyIVA",
    technologies: ["Python", "Assetto Corsa", "Numpy"],
  },
  {
    id: 5,
    title: "Tales of Nuiryn",
    description:
      "In June 2020, my friends and I entered a game jam (game hackathon) hosted by the University of Waterloo's Games Institute. I was one of the lead developers on our team where we somehow won an award. Personally, I think making an RPG for a game jam is a terrible idea.",
    image:
      "https://github.com/CloseZad/oldPortfolio/blob/main/src/images/Winner.jpg?raw=true",
    githubUrl: "https://github.com/CloseZad/GameJam2020-WON-AWARD-",
    liveUrl: null,
    videoUrl: null,
    technologies: ["C#", "Unity3D", "Java"],
  },
  {
    id: 6,
    title: "Disgraph (Hack the North 2020 Submission)",
    description:
      "Wrote script functions for a discord bot that generates graphs from user input data based on graph style choice and details.",
    image:
      "https://github.com/CloseZad/oldPortfolio/blob/main/src/images/DisGraph.png?raw=true",
    githubUrl: "https://github.com/brandonnly/HTN-2020",
    liveUrl: "https://devpost.com/software/disgraph",
    videoUrl: null,
    technologies: ["Python", "Matplotlib", "Discord API"],
  },
  {
    id: 7,
    title: "chAD (EngHacks 2021 Submission)",
    description:
      "Designed social media monetization system via a discord bot that generates custom ads based on wishes of the server's owner. Curated for businesses looking to market in new spaces, and server owners looking to make ad-revenue.",
    image: "https://tyseer2335.github.io/chAD-Bot/images/logo.png",
    githubUrl: "https://github.com/joonsauce/EngHack2021",
    liveUrl:
      "https://devpost.com/software/chad-the-ad-bot-for-discord-servers?ref_content=my-projects-tab&ref_feature=my-projects",
    videoUrl: null,
    technologies: ["Python", "Discord API"],
  },
];

function ProjectsCarousel() {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isAutoPlaying, setIsAutoPlaying] = useState(true);
  const [isVisible, setIsVisible] = useState(true);
  const containerRef = useRef(null);
  const resumeTimerRef = useRef(null);

  // Pause auto-play while carousel is scrolled out of view
  useEffect(() => {
    const node = containerRef.current;
    if (!node || typeof IntersectionObserver === "undefined") return undefined;

    const observer = new IntersectionObserver(
      ([entry]) => setIsVisible(entry.isIntersecting),
      { threshold: 0.2 }
    );
    observer.observe(node);
    return () => observer.disconnect();
  }, []);

  // Auto-play timer (only active when visible and not paused by user)
  useEffect(() => {
    if (!isAutoPlaying || !isVisible) return undefined;

    const interval = setInterval(() => {
      setCurrentIndex((prevIndex) => (prevIndex + 1) % PROJECTS.length);
    }, 5000);

    return () => clearInterval(interval);
  }, [isAutoPlaying, isVisible]);

  // Clear pending resume timer on unmount
  useEffect(() => {
    return () => {
      if (resumeTimerRef.current) {
        clearTimeout(resumeTimerRef.current);
      }
    };
  }, []);

  const pauseAndScheduleResume = useCallback(() => {
    setIsAutoPlaying(false);
    if (resumeTimerRef.current) {
      clearTimeout(resumeTimerRef.current);
    }
    resumeTimerRef.current = setTimeout(() => {
      setIsAutoPlaying(true);
    }, 10000);
  }, []);

  const goToSlide = useCallback(
    (index) => {
      setCurrentIndex(index);
      pauseAndScheduleResume();
    },
    [pauseAndScheduleResume]
  );

  const goToPrevious = useCallback(() => {
    setCurrentIndex((prev) => (prev === 0 ? PROJECTS.length - 1 : prev - 1));
    pauseAndScheduleResume();
  }, [pauseAndScheduleResume]);

  const goToNext = useCallback(() => {
    setCurrentIndex((prev) => (prev + 1) % PROJECTS.length);
    pauseAndScheduleResume();
  }, [pauseAndScheduleResume]);

  const currentProject = PROJECTS[currentIndex];

  return (
    <div className="carousel-container" ref={containerRef}>
      <div className="carousel-wrapper">
        {/* Navigation Arrows */}
        <button
          type="button"
          className="carousel-nav carousel-nav-left"
          onClick={goToPrevious}
          aria-label="Previous project"
        >
          <FontAwesomeIcon icon={faChevronLeft} />
        </button>

        <button
          type="button"
          className="carousel-nav carousel-nav-right"
          onClick={goToNext}
          aria-label="Next project"
        >
          <FontAwesomeIcon icon={faChevronRight} />
        </button>

        {/* Main Content */}
        <div className="carousel-content">
          <div className="carousel-image-container">
            <img
              src={currentProject.image}
              alt={currentProject.title}
              className="carousel-image"
              loading="lazy"
              decoding="async"
            />
            <div className="carousel-overlay">
              <div className="carousel-tech-stack">
                {currentProject.technologies.map((tech, index) => (
                  <span key={`${tech}-${index}`} className="tech-tag">
                    {tech}
                  </span>
                ))}
              </div>
            </div>
          </div>

          <div className="carousel-info">
            <div className="carousel-header">
              <h3 className="carousel-title">
                <a
                  href={currentProject.githubUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="title-link"
                >
                  {currentProject.title}
                  <FontAwesomeIcon icon={faGithub} className="github-icon" />
                </a>
              </h3>
            </div>

            <p className="carousel-description">{currentProject.description}</p>

            <div className="carousel-links">
              <a
                href={currentProject.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="project-link github-link"
              >
                <FontAwesomeIcon icon={faGithub} />
                View Code
              </a>

              {currentProject.videoUrl && (
                <a
                  href={currentProject.videoUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="project-link video-link"
                >
                  <FontAwesomeIcon icon={faYoutube} />
                  Video Demo
                </a>
              )}

              {currentProject.liveUrl && (
                <a
                  href={currentProject.liveUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="project-link live-link"
                >
                  <FontAwesomeIcon icon={faExternalLinkAlt} />
                  Live
                </a>
              )}
            </div>
          </div>
        </div>

        {/* Dots Indicator */}
        <div className="carousel-dots">
          {PROJECTS.map((project, index) => (
            <button
              type="button"
              key={project.id}
              className={`carousel-dot ${
                index === currentIndex ? "active" : ""
              }`}
              onClick={() => goToSlide(index)}
              aria-label={`Go to project ${index + 1}: ${project.title}`}
            />
          ))}
        </div>

        {/* Progress Bar */}
        <div className="carousel-progress">
          <div
            className="carousel-progress-bar"
            style={{
              width: `${((currentIndex + 1) / PROJECTS.length) * 100}%`,
            }}
          />
        </div>
      </div>
    </div>
  );
}

export default memo(ProjectsCarousel);
