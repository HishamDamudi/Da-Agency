import React, { useState } from "react";
import { useNavigate, useLocation } from "react-router-dom";
import { Link as ScrollLink, animateScroll as scroll } from "react-scroll";
import "../css/Navbar.css";
import logo from "../assets/logoo.png";

const Navbar = () => {
  const [navOpen, setNavOpen] = useState(false);
  const navigate = useNavigate();
  const location = useLocation();

  const toggleNav = () => setNavOpen(!navOpen);
  const closeNav = () => setNavOpen(false);

  // Navigate to section even from other route
  const goToSection = (id) => {
    if (location.pathname !== "/") {
      navigate("/");
      setTimeout(() => {
        scroll.scrollTo(document.getElementById(id)?.offsetTop - 80, {
          duration: 600,
          smooth: true,
        });
      }, 400);
    }
    closeNav();
  };

  return (
    <div className="navbars">
      <header>
        <nav className="container">
          {/* Logo */}
          <div className="logo" onClick={() => { navigate("/"); scroll.scrollToTop(); closeNav(); }}>
            <img src={logo} alt="Logo" width={100} height={50} style={{ cursor: "pointer" }} />
          </div>

          {/* Center Navigation */}
          <div className={`nav-center ${navOpen ? "show_list" : ""}`}>
            <ul className="NavLinks">
              <li>
                <ScrollLink to="home" smooth duration={600} offset={-80} onClick={closeNav}>
                  HOME
                </ScrollLink>
              </li>
              <li>
                <ScrollLink to="about" smooth duration={600} offset={-80} onClick={closeNav}>
                  ABOUT
                </ScrollLink>
              </li>
              <li>
                <ScrollLink to="services" smooth duration={600} offset={-80} onClick={closeNav}>
                  SERVICES
                </ScrollLink>
              </li>
              <li>
                <ScrollLink to="product" smooth duration={600} offset={-80} onClick={closeNav}>
                  PRODUCTS
                </ScrollLink>
              </li>
              <li>
                <ScrollLink to="contact" smooth duration={600} offset={-80} onClick={closeNav}>
                  CONTACT
                </ScrollLink>
              </li>
            </ul>

    
          </div>

          {/* Hamburger */}
          <div className="navTrigger" onClick={toggleNav}>
            <i></i><i></i><i></i>
          </div>
        </nav>
      </header>
    </div>
  );
};

export default Navbar;
