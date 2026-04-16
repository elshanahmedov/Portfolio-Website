import React from "react";
import aboutData from "../data/about.json";

import {
  FaPhoneAlt,
  FaEnvelope,
  FaFacebook,
  FaTwitter,
  FaGithub,
} from "react-icons/fa";

import { BsLinkedin } from "react-icons/bs";

import "../assets/styles/Address.scss";

const Address = () => {
  const contact = aboutData.contact;

  return (
    <section className="ad" id="contacts">
      <div className="ad-inner">
        <div className="ad-header">
          <span className="ad-label">CONTACT</span>

          <h1 className="ad-title">
            Let's <span className="ad-accent">connect</span>
          </h1>
        </div>

        <div className="ad-grid">
          <div className="ad-item">
            <FaPhoneAlt />
            <a href={`tel:${contact.phone}`}>{contact.phone}</a>
          </div>

          <div className="ad-item">
            <FaEnvelope />
            <a href={`mailto:${contact.email}`}>{contact.email}</a>
          </div>

          <div className="ad-item">
            <BsLinkedin />
            <a
              href={contact.linkedin}
              target="_blank"
              rel="noopener noreferrer"
            >
              LinkedIn Profile
            </a>
          </div>

          <div className="ad-item">
            <FaGithub />
            <a href={contact.github} target="_blank" rel="noopener noreferrer">
              GitHub Profile
            </a>
          </div>

          <div className="ad-item">
            <FaFacebook />
            <a
              href={contact.facebook}
              target="_blank"
              rel="noopener noreferrer"
            >
              Facebook
            </a>
          </div>

          <div className="ad-item">
            <FaTwitter />
            <a href={contact.twitter} target="_blank" rel="noopener noreferrer">
              Twitter
            </a>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Address;
