import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faLocationDot } from "@fortawesome/free-solid-svg-icons";
import aboutData from "../data/about.json";
import ProfilePicture from "../assets/images/myimage.jpeg";
import Navigation from "../components/Navigation";
import "../assets/styles/Panel.scss";

export default function Panel() {
  return (
    <aside className="panel">
      <div className="panel__brand">
        <span className="panel__brand-mark">EA</span>
        <span className="panel__brand-text">Portfolio</span>
      </div>

      <div className="panel__hero">
        <div className="panel__avatar-wrapper">
          <img
            src={ProfilePicture}
            alt="Profile"
            className="panel__brand-logo"
          />
        </div>

        <div className="panel__identity">
          <h2 className="panel__name">{aboutData.name}</h2>
          <p className="panel__headline">{aboutData.headline}</p>

          <div className="panel__location">
            <FontAwesomeIcon icon={faLocationDot} />
            <span>{aboutData.location}</span>
          </div>
        </div>
      </div>

      <div className="panel__divider" />

      <div className="panel__nav-block">
        <span className="panel__section-label">Navigation</span>
        <Navigation />
      </div>

      <div className="panel__divider" />
    </aside>
  );
}
