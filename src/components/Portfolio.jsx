import { useMemo, useState } from "react";
import aboutData from "../data/about.json";
import "../assets/styles/Portfolio.scss";

const Portfolio = () => {
  const [activeTab, setActiveTab] = useState("all");

  const normalize = (value) => (value || "").trim().toLowerCase();

  const projects = useMemo(() => {
    return aboutData.projects || [];
  }, []);

  const displayData = useMemo(() => {
    if (normalize(activeTab) === "all") return projects;

    return projects.filter(
      (item) => normalize(item.category) === normalize(activeTab),
    );
  }, [projects, activeTab]);

  return (
    <section className="pf" id="portfolio">
      <div className="pf-inner">
        <div className="pf-header">
          <span className="pf-label">PROJECTS</span>
          <h1 className="pf-title">
            Selected <span className="pf-accent">work</span>
          </h1>
        </div>

        <div className="pf-tabs">
          <button
            className={`pf-tab ${activeTab === "all" ? "active" : ""}`}
            onClick={() => setActiveTab("all")}
          >
            All
          </button>

          <button
            className={`pf-tab ${activeTab === "ui" ? "active" : ""}`}
            onClick={() => setActiveTab("ui")}
          >
            UI
          </button>

          <button
            className={`pf-tab ${activeTab === "code" ? "active" : ""}`}
            onClick={() => setActiveTab("code")}
          >
            Code
          </button>
        </div>

        <div className="pf-grid">
          {displayData.map((item) => (
            <article key={item.title} className="pf-card">
              <div className="pf-card__image-wrap">
                <img
                  src={item.image}
                  alt={item.title}
                  className="pf-card__image"
                />
              </div>

              <div className="pf-card__content">
                <div className="pf-card__top">
                  <h3 className="pf-card__title">{item.title}</h3>
                  <span className="pf-card__category">
                    {item.category?.toUpperCase()}
                  </span>
                </div>

                <p className="pf-card__text">{item.description}</p>

                <div className="pf-card__tags">
                  {(item.tags || []).map((tag, index) => (
                    <span key={index} className="pf-card__tag">
                      {tag}
                    </span>
                  ))}
                </div>

                <a
                  href={item.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="pf-card__link"
                >
                  View Source ↗
                </a>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Portfolio;
