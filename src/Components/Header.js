import React, { useState } from 'react';
import './Header.css';
import 'bootstrap/dist/css/bootstrap.min.css';
import { Link as ScrollLink } from 'react-scroll';

function Header() {
  const [isCollapsed, setIsCollapsed] = useState(true);
  const [isTogglerActive, setIsTogglerActive] = useState(false);

  const handleToggle = () => {
    setIsCollapsed(!isCollapsed);
    setIsTogglerActive(!isTogglerActive);
  };

  return (
    <nav className="navbar navbar-expand-lg custom-navbar" role="navigation" aria-label="main navigation">
      <div className="container-fluid">
        <a href="/" className="navbar-brand" aria-label="Pavan Karthik Portfolio">
          <h1 className="navbar-title">Pavan Karthik's Portfolio</h1>
        </a>

        <button
          className={`navbar-toggler ${isTogglerActive ? 'active' : ''}`}
          type="button"
          onClick={handleToggle}
          aria-controls="navbarNav"
          aria-expanded={!isCollapsed}
          aria-label="Toggle navigation"
        >
          <span className="navbar-toggler-icon"></span>
        </button>

        <div className={`collapse navbar-collapse ${isCollapsed ? '' : 'show'}`} id="navbarNav">
          <ul className="navbar-nav ms-auto">
            <li className="nav-item">
              <ScrollLink
                to="Pavan"
                smooth={true}
                duration={1000}
                className="nav-link"
                onClick={handleToggle}
                role="link"
                aria-label="About Me"
              >
                About Me
              </ScrollLink>
            </li>
            <li className="nav-item">
              <ScrollLink
                to="Skills-Heading"
                smooth={true}
                duration={1000}
                className="nav-link"
                onClick={handleToggle}
                role="link"
                aria-label="Skills"
              >
                Skills
              </ScrollLink>
            </li>
            <li className="nav-item">
              <ScrollLink
                to="Projects-Section"
                smooth={true}
                duration={1000}
                className="nav-link"
                onClick={handleToggle}
                role="link"
                aria-label="Projects"
              >
                Projects
              </ScrollLink>
            </li>
            <li className="nav-item">
              <ScrollLink
                to="Contact-Section"
                smooth={true}
                duration={1000}
                className="nav-link"
                onClick={handleToggle}
                role="link"
                aria-label="Contact"
              >
                Contact
              </ScrollLink>
            </li>
          </ul>
        </div>
      </div>
    </nav>
  );
}

export default Header;