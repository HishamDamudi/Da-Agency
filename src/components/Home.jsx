import React from "react";
import "../css/Home.css";
import heroImg from "../assets/plumb.jpg";

const Home = () => {
  return (
    <section
      id="home"
      className="hero"
      style={{ backgroundImage: `url(${heroImg})` }}
    >
      <div className="hero-inner">

        {/* White Content Card */}
        <div className="hero-card">
          <span className="tag">Authorised Dealer</span>

          <h1>DA AGENCY</h1>
          <h2>Brand King Plumbing Products</h2>

          <p>
            DA Agency is a trusted supplier of high-quality plumbing solutions.
            We specialize in <strong>UPVC, CPVC, PVC, and GI pipes & fittings</strong>,
            along with modern bathroom accessories and essential plumbing utilities.
          </p>

          <p className="sub-text">
            Engineered for durability, leak-proof performance, and long service life.
            Trusted by plumbers, builders, and contractors.
          </p>

          <a href="#products" className="cta-btn">Our Products</a>
        </div>

        {/* Stats Card */}
        <div className="hero-stat">
          <h3>400+</h3>
          <p>Clients Served</p>
        </div>

      </div>
    </section>
  );
};

export default Home;
