import { useState } from "react";
import Panel from "../components/Panel";
import TimeLine from "../components/TimeLine";
import Portfolio from "../components/Portfolio";
import Address from "../components/Address";
import About from "../components/About";
import "../assets/styles/Inner.scss";

import { faAngleUp } from "@fortawesome/free-solid-svg-icons";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";

const Inner = () => {
  const [isPanelOpen, setPanelOpen] = useState(true);

  const closePanel = () => {
    setPanelOpen(false);
  };

  const handleUpButtonClick = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <div className="main">
      <aside className={`main__sidebar ${isPanelOpen ? "open" : "closed"}`}>
        <Panel closePanel={closePanel} />
      </aside>

      {isPanelOpen && (
        <div className="main__overlay" onClick={closePanel}></div>
      )}

      <main className="main-content">
        <div className="content">
          <About />
          <TimeLine id="education" title="Education" type="education" />
          <TimeLine id="experience" title="Experience" type="experience" />
          <Portfolio />
          <Address />
        </div>

        <button className="back-to-top-button" onClick={handleUpButtonClick}>
          <FontAwesomeIcon icon={faAngleUp} />
        </button>
      </main>
    </div>
  );
};

export default Inner;
