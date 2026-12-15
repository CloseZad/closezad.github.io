import React, { useState, useEffect, useRef, lazy, Suspense, memo } from "react";
import "./App.css";
import newvid from "./newvid.mp4";
import videoPoster from "./newvid-poster.webp";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faInstagram } from "@fortawesome/free-brands-svg-icons/faInstagram";
import { faLinkedin } from "@fortawesome/free-brands-svg-icons/faLinkedin";
import { faGithub } from "@fortawesome/free-brands-svg-icons/faGithub";
import { faEnvelope } from "@fortawesome/free-solid-svg-icons/faEnvelope";
import { faBars } from "@fortawesome/free-solid-svg-icons/faBars";
import { faTimes } from "@fortawesome/free-solid-svg-icons/faTimes";
import resume from "./Updated.pdf";
import melol from "./images/melol.webp";

// Code-split below-the-fold and conditional views for a lighter initial bundle
const Timeline = lazy(() => import("./components/Timeline"));
const ProjectsCarousel = lazy(() => import("./components/ProjectsCarousel"));
const GameGallery = lazy(() => import("./components/GameGallery"));
const SecretView = lazy(() => import("./components/SecretView"));

const SECRET_DATE = "2025-07-22";

function detectMobileDevice() {
  if (typeof window === "undefined" || typeof navigator === "undefined") {
    return false;
  }
  const ua = navigator.userAgent || navigator.vendor || window.opera || "";
  if (
    /Android|webOS|iPhone|iPad|iPod|BlackBerry|IEMobile|Opera Mini|Mobile/i.test(
      ua
    )
  ) {
    return true;
  }
  // iPadOS 13+ desktop-class UA with multi-touch
  if (navigator.maxTouchPoints > 1 && /Macintosh/i.test(ua)) {
    return true;
  }
  return false;
}

const BackgroundLayer = memo(function BackgroundLayer({
  isMobileDevice,
  children,
}) {
  const videoRef = useRef(null);

  // Ensure reliable muted autoplay on desktop and pause when tab is hidden
  useEffect(() => {
    if (isMobileDevice) return undefined;

    const video = videoRef.current;
    if (!video) return undefined;

    video.defaultMuted = true;
    video.muted = true;
    const playPromise = video.play();
    if (playPromise !== undefined) {
      playPromise.catch(() => {});
    }

    const handleVisibilityChange = () => {
      if (!videoRef.current) return;
      if (document.hidden) {
        videoRef.current.pause();
      } else {
        videoRef.current.play().catch(() => {});
      }
    };

    document.addEventListener("visibilitychange", handleVisibilityChange);
    return () =>
      document.removeEventListener("visibilitychange", handleVisibilityChange);
  }, [isMobileDevice]);

  return (
    <div className="background-container">
      {isMobileDevice ? (
        <div className="gradient-background" aria-hidden="true">
          <div className="gradient-orb gradient-orb--one" />
          <div className="gradient-orb gradient-orb--two" />
          <div className="gradient-orb gradient-orb--three" />
          <div className="gradient-grid" />
        </div>
      ) : (
        <div className="background-video-wrapper" aria-hidden="true">
          <video
            ref={videoRef}
            src={newvid}
            autoPlay
            loop
            muted
            playsInline
            preload="auto"
            poster={videoPoster}
            controls={false}
            disablePictureInPicture
            disableRemotePlayback
            tabIndex={-1}
            className="background-video"
            onContextMenu={(e) => e.preventDefault()}
            onCanPlay={(e) => {
              const vid = e.currentTarget;
              vid.muted = true;
              if (vid.paused && !document.hidden) {
                vid.play().catch(() => {});
              }
            }}
          />
        </div>
      )}
      <div className="content">{children}</div>
    </div>
  );
});

const Navbar = memo(function Navbar() {
  const [showDropdown, setShowDropdown] = useState(false);

  const toggleDropdown = () => setShowDropdown((prev) => !prev);
  const closeDropdown = () => setShowDropdown(false);

  return (
    <nav className="navbar">
      <div className="menu-button">
        <span style={{ color: "white", fontWeight: "bold" }}>Farzad Rahman</span>
        <button
          type="button"
          className="dropbtn"
          onClick={toggleDropdown}
          aria-label="Toggle navigation menu"
          aria-expanded={showDropdown}
        >
          <FontAwesomeIcon icon={showDropdown ? faTimes : faBars} />
          <span>{showDropdown ? "Close" : "Menu"}</span>
        </button>
      </div>
      <div className={`dropdown-content ${showDropdown ? "show" : ""}`}>
        <a href="#welcome" onClick={closeDropdown}>
          Welcome
        </a>
        <a href="#work" onClick={closeDropdown}>
          Work Experience
        </a>
        <a href="#projects" onClick={closeDropdown}>
          Projects
        </a>
        <a href="#GameGallery" onClick={closeDropdown}>
          Game Gallery
        </a>
      </div>

      <div className="navbar-content">
        <a href="#welcome">Welcome</a>
        <a href="#work">Work Experience</a>
        <a href="#projects">Projects</a>
        <a href="#GameGallery">Game Gallery</a>
      </div>
    </nav>
  );
});

const SectionFallback = () => (
  <div style={{ padding: "40px", color: "rgba(255,255,255,0.7)" }}>
    Loading...
  </div>
);

function App() {
  const [page, setPage] = useState("splash");
  const [showQuestion, setShowQuestion] = useState(false);
  const [questionAnswer, setQuestionAnswer] = useState("");
  const passwordInputRef = useRef(null);

  const [isMobileDevice] = useState(detectMobileDevice);

  const handleEnterPortfolio = (e) => {
    e.preventDefault();
    setPage("");
  };

  const handleCheckPassword = (e) => {
    e.preventDefault();
    const answer = passwordInputRef.current?.value || "";
    if (answer === "Mio") {
      setPage("Mio");
    } else {
      setPage("");
    }
  };

  const handleSubmitDate = (emptyMessage) => {
    if (questionAnswer === SECRET_DATE) {
      setPage("secret");
      setShowQuestion(false);
      setQuestionAnswer("");
    } else {
      alert(emptyMessage);
      setQuestionAnswer("");
    }
  };

  if (page === "Mio") {
    return (
      <div
        style={{
          minHeight: "100vh",
          width: "100vw",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          background: "#000",
          color: "#fff",
          textAlign: "center",
          fontSize: "1.25rem",
          padding: "20px",
        }}
      >
        <p style={{ margin: 0 }}>
          You genuinely may be the worst person I have ever met. You care for
          nobody but yourself. No wonder you always used to ask why people
          don't like you. No wonder you have so many "ops". No wonder even your
          family treats you like such. Good Riddance.
        </p>
      </div>
    );
  }

  return (
    <BackgroundLayer isMobileDevice={isMobileDevice}>
      {page === "splash" && (
        <div className="header-wrapper">
          <div className="main-info">
            <button
              type="button"
              className="enter-button"
              onClick={handleEnterPortfolio}
            >
              <h1>Enter Portfolio</h1>
            </button>

            <form onSubmit={handleCheckPassword} className="password-form">
              <input
                ref={passwordInputRef}
                id="password"
                name="password"
                type="password"
                className="password-input"
                placeholder="Enter special access code"
              />
              <button type="submit" className="password-button">
                Enter with Password
              </button>
            </form>
          </div>
        </div>
      )}

      {page === "" && (
        <>
          <Navbar />
          <main>
            <div id="welcome" className="section section--hero">
              <img
                src={melol}
                alt="Farzad Rahman"
                width="200"
                height="200"
                fetchPriority="high"
                decoding="async"
                className="profile-photo"
              />
              <h1>Hi, I'm Farzad</h1>
              <p>
                This site is in no way a representation of myself nor my image,
                but maybe you'd want to work with me after seeing this glorified
                linktree
              </p>
              <div className="social-icons">
                <a
                  href="https://github.com/closezad"
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="GitHub Profile"
                >
                  <FontAwesomeIcon icon={faGithub} />
                </a>
                <a
                  href="https://linkedin.com/in/farzadrahman"
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="LinkedIn Profile"
                >
                  <FontAwesomeIcon icon={faLinkedin} />
                </a>
                <a
                  href="mailto:farzadrahman20@gmail.com"
                  aria-label="Email Contact"
                >
                  <FontAwesomeIcon icon={faEnvelope} />
                </a>
                <a
                  href="https://instagram.com/closezad"
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Instagram Profile"
                >
                  <FontAwesomeIcon icon={faInstagram} />
                </a>
              </div>
              <div className="resume-buttons">
                <a
                  href={resume}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="resume-button"
                >
                  Software Resume
                </a>
              </div>
            </div>

            <div id="work" className="section">
              <Suspense fallback={<SectionFallback />}>
                <Timeline />
              </Suspense>
            </div>

            <div id="projects" className="section">
              <h1>Projects</h1>
              <p style={{ marginBottom: "40px" }}>
                Here are some of the projects I've worked on. Each represents a
                different aspect of my development journey and technical
                expertise.
              </p>
              <Suspense fallback={<SectionFallback />}>
                <ProjectsCarousel />
              </Suspense>
            </div>

            <div id="GameGallery" className="section">
              <h1>Game Gallery</h1>
              <p style={{ marginBottom: "40px" }}>
                Explore my gaming experiences and screenshots from various games
                I've played. Click on any game icon to view a collection of
                screenshots and moments.
              </p>
              <Suspense fallback={<SectionFallback />}>
                <GameGallery />
              </Suspense>
            </div>
          </main>
        </>
      )}

      {page === "secret" && (
        <Suspense fallback={<SectionFallback />}>
          <SecretView onBack={() => setPage("")} />
        </Suspense>
      )}

      {page !== "" && page !== "splash" && page !== "secret" && (
        <div
          style={{
            position: "fixed",
            top: "20px",
            left: "20px",
            zIndex: 1001,
            background: "rgba(0,0,0,0.8)",
            padding: "10px 20px",
            borderRadius: "8px",
          }}
        >
          <button
            type="button"
            onClick={() => setPage("")}
            style={{
              background: "none",
              border: "none",
              color: "white",
              cursor: "pointer",
              fontSize: "16px",
              fontWeight: "bold",
              marginBottom: "10px",
              display: "block",
            }}
          >
            ← Back to Portfolio
          </button>

          <button
            type="button"
            onClick={() => setShowQuestion((prev) => !prev)}
            style={{
              background: "rgba(255,255,255,0.1)",
              border: "1px solid rgba(255,255,255,0.3)",
              color: "white",
              cursor: "pointer",
              fontSize: "14px",
              padding: "5px 10px",
              borderRadius: "4px",
              marginBottom: showQuestion ? "10px" : "0",
            }}
          >
            {showQuestion ? "Hide Secret Question" : "Show Secret Question"}
          </button>

          {showQuestion && (
            <div style={{ marginTop: "10px" }}>
              <p
                style={{
                  color: "white",
                  fontSize: "14px",
                  marginBottom: "8px",
                }}
              >
                When was our first date
              </p>
              <input
                type="date"
                value={questionAnswer}
                onChange={(e) => setQuestionAnswer(e.target.value)}
                placeholder="YYYY-MM-DD"
                style={{
                  padding: "5px 8px",
                  borderRadius: "4px",
                  border: "1px solid rgba(255,255,255,0.3)",
                  background: "rgba(255,255,255,0.1)",
                  color: "white",
                  fontSize: "14px",
                  width: "150px",
                  marginRight: "8px",
                }}
                onKeyDown={(e) => {
                  if (e.key === "Enter") {
                    handleSubmitDate("Incorrect date!");
                  }
                }}
              />
              <button
                type="button"
                onClick={() => handleSubmitDate("You're not her???")}
                style={{
                  background: "rgba(0,255,0,0.2)",
                  border: "1px solid rgba(0,255,0,0.5)",
                  color: "white",
                  cursor: "pointer",
                  fontSize: "12px",
                  padding: "5px 8px",
                  borderRadius: "4px",
                }}
              >
                Submit
              </button>
            </div>
          )}
        </div>
      )}
    </BackgroundLayer>
  );
}

export default App;
