import { useNavigate } from "react-router-dom";
import {
  faArrowUpRightFromSquare,
  faFileArrowDown,
} from "@fortawesome/free-solid-svg-icons";
import { faGithub, faLinkedin } from "@fortawesome/free-brands-svg-icons";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import aboutData from "../data/about.json";
import "../assets/styles/Home.scss";

const Home = () => {
  const navigate = useNavigate();

  const handleNavigateToSection = (sectionId) => {
    navigate(`/inner#${sectionId}`);

    setTimeout(() => {
      const element = document.getElementById(sectionId);
      if (element) {
        element.scrollIntoView({
          behavior: "smooth",
          block: "start",
        });
      }
    }, 150);
  };

  const handleKnowMore = () => {
    navigate("/inner");
  };

  const handleDownloadCV = () => {
    if (aboutData.cvUrl) {
      const link = document.createElement("a");
      link.href = aboutData.cvUrl;
      link.download = "CV.pdf";
      link.target = "_blank";
      link.rel = "noopener noreferrer";
      link.click();
    }
  };

  return (
    <section className="hp">
      <div className="hp-noise" />
      <div className="hp-grid" />
      <div className="hp-orb hp-orb1" />
      <div className="hp-orb hp-orb2" />

      <div className="hp-inner">
        <nav className="hp-topbar">
          <span className="hp-logo">EA — PORTFOLIO</span>

          <div className="hp-nav">
            <button
              type="button"
              className="hp-nav-link"
              onClick={() => handleNavigateToSection("about-main")}
            >
              About
            </button>

            <button
              type="button"
              className="hp-nav-link"
              onClick={() => handleNavigateToSection("portfolio")}
            >
              Projects
            </button>

            <button
              type="button"
              className="hp-nav-link"
              onClick={() => handleNavigateToSection("contacts")}
            >
              Contact
            </button>
          </div>
        </nav>

        <main className="hp-hero">
          <div className="hp-available">
            <span className="hp-dot" />
            AVAILABLE FOR OPPORTUNITIES
          </div>

          <h1 className="hp-headline">
            {aboutData.name?.split(" ")[0]}
            <br />
            <em>—</em>{" "}
            <span className="hp-accent">
              {aboutData.name?.split(" ").slice(1).join(" ")}
            </span>
          </h1>

          <div className="hp-row">
            <p className="hp-desc">
              {aboutData.homeDescription ||
                "IT student at Vistula University. Building things at the intersection of web design and software quality. Based in Warsaw, originally from Azerbaijan."}
            </p>

            <div className="hp-actions">
              <button
                type="button"
                className="hp-btn hp-btn-primary"
                onClick={handleKnowMore}
              >
                Know More <span className="hp-arrow">→</span>
              </button>

              {aboutData.cvUrl && (
                <button
                  type="button"
                  className="hp-btn hp-btn-ghost"
                  onClick={handleDownloadCV}
                >
                  Download CV{" "}
                  <span className="hp-arrow">
                    <FontAwesomeIcon icon={faFileArrowDown} />
                  </span>
                </button>
              )}
            </div>
          </div>

          <div className="hp-socials">
            {aboutData.contact?.linkedin && (
              <a
                href={aboutData.contact.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="hp-social"
                aria-label="LinkedIn"
              >
                <FontAwesomeIcon icon={faLinkedin} />
              </a>
            )}

            {aboutData.contact?.github && (
              <a
                href={aboutData.contact.github}
                target="_blank"
                rel="noopener noreferrer"
                className="hp-social"
                aria-label="GitHub"
              >
                <FontAwesomeIcon icon={faGithub} />
              </a>
            )}

            {aboutData.cvUrl && (
              <a
                href={aboutData.cvUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="hp-social"
                aria-label="CV"
              >
                <FontAwesomeIcon icon={faArrowUpRightFromSquare} />
              </a>
            )}
          </div>
        </main>
      </div>
    </section>
  );
};

export default Home;
