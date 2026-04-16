import React from "react";
import aboutData from "../data/about.json";
import "../assets/styles/About.scss";

function About() {
  return (
    <section className="ap">
      <div className="ap-noise" />
      <div className="ap-grid" />
      <div className="ap-orb ap-orb1" />
      <div className="ap-orb ap-orb2" />

      <div className="ap-inner">
        <nav className="ap-topbar">
          <span className="ap-logo">EA — ABOUT</span>
          <div className="ap-nav">
            <a href="#about-main">Profile</a>
            <a href="#experience">Experience</a>
            <a href="#skills">Skills</a>
          </div>
        </nav>

        <main className="ap-main" id="about-main">
          <div className="ap-label">ABOUT ME</div>

          <h1 className="ap-title">
            Building with <span className="ap-accent">clarity</span>,
            <br />
            learning through <span className="ap-accent">practice</span>.
          </h1>

          <div className="ap-content">
            <div className="ap-left">
              {(aboutData.about || []).map((paragraph, index) => (
                <p key={index} className="ap-text">
                  {paragraph}
                </p>
              ))}
            </div>

            <div className="ap-right">
              <div className="ap-card" id="skills">
                <span className="ap-card-label">FOCUS</span>
                {(aboutData.skills || []).map((skill, index) => (
                  <p key={index}>{skill}</p>
                ))}
              </div>
            </div>
          </div>
        </main>

        <div className="ap-footer-tags">
          {(aboutData.tags || []).map((tag, index) => (
            <span key={index} className="ap-tag">
              {tag}
            </span>
          ))}
        </div>

        <footer className="ap-footer"></footer>
      </div>
    </section>
  );
}

export default About;
