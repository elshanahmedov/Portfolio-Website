import React, { useState } from "react";
import { Link } from "react-scroll";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faHouse } from "@fortawesome/free-solid-svg-icons";
import { navlist } from "../utils/navList";
import { useNavigate } from "react-router-dom";

function Navigation() {
  const [activeTab, setActiveTab] = useState("about-main");

  const navigate = useNavigate();

  return (
    <nav className="nav">
      <button className="nav-home-btn" onClick={() => navigate("/")}>
        <FontAwesomeIcon icon={faHouse} />
        Home
      </button>

      <ul className="nav-list">
        {navlist.map((list) => (
          <li key={list.id}>
            <Link
              to={list.to}
              spy={true}
              smooth={true}
              offset={-20}
              duration={500}
              className={`nav-link ${activeTab === list.to ? "active" : ""}`}
              onClick={() => setActiveTab(list.to)}
            >
              <div className="nav-item-wrapper">
                <FontAwesomeIcon icon={list.icon} />

                <span className="nav-text">{list.list}</span>
              </div>
            </Link>
          </li>
        ))}
      </ul>
    </nav>
  );
}

export default Navigation;
