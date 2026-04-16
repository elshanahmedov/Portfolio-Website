import React from "react";
import aboutData from "../data/about.json";
import "../assets/styles/timeline.scss";

function TimeLine({ id, title = "Education", type = "education" }) {
  const timelineData = Array.isArray(aboutData[type]) ? aboutData[type] : [];

  return (
    <section id={id} className="tl">
      <div className="tl-inner">
        <nav className="tl-topbar">
          <span className="tl-logo">EA — {title.toUpperCase()}</span>
          <div className="tl-nav">
            <a href="#timeline-main">Timeline</a>
            <a href="#timeline-list">Details</a>
          </div>
        </nav>

        <main className="tl-main" id="timeline-main">
          <div className="tl-label">TIMELINE</div>
          <h1 className="tl-title">{title}</h1>

          <div className="tl-list" id="timeline-list">
            {timelineData.map((event, index) => (
              <div className="tl-item" key={index}>
                <div className="tl-side">
                  <span className="tl-date">{event.date}</span>
                  <span className="tl-dot" />
                  {index !== timelineData.length - 1 && (
                    <span className="tl-line" />
                  )}
                </div>

                <div className="tl-card">
                  <h3 className="tl-card__title">{event.title}</h3>
                  <p className="tl-card__text">{event.text}</p>
                </div>
              </div>
            ))}
          </div>
        </main>

        <footer className="tl-footer"></footer>
      </div>
    </section>
  );
}

export default TimeLine;
