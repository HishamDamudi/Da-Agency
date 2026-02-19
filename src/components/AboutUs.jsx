import React from "react";
import "../css/Aboutus.css";

const About = () => {
  return (
    <section id="about" className="about-page">
      <div className="about-wrapper">

        {/* Heading */}
        <div className="about-header">
          <span className="about-tag">Who We Are</span>
          <h1>About DA Agency</h1>
          <p>
            Trusted plumbing solutions backed by quality, reliability, and experience.
          </p>
        </div>

        {/* Content Card */}
        <div className="about-card">
          <p>
            <strong>DA Agency</strong> is an authorised dealer of
            <strong> Brand King Plumbing Products</strong>, supplying premium
            plumbing materials to residential, commercial, and industrial projects.
          </p>

          <p>
            We specialize in <strong>UPVC, CPVC, PVC, and GI pipes & fittings</strong>,
            along with modern bathroom accessories and essential plumbing utilities.
            Our products are carefully selected to meet industry standards for
            durability, safety, and performance.
          </p>

          <p>
            Over the years, DA Agency has earned the trust of plumbers, builders,
            contractors, and developers by delivering consistent quality, transparent
            pricing, and dependable service.
          </p>

          <div className="about-features">
            <div>✔ Authorised Brand King Dealer</div>
            <div>✔ Wholesale & Retail Supply</div>
            <div>✔ Quality-Tested Products</div>
            <div>✔ Professional Support</div>
          </div>
        </div>

        {/* Mission / Vision */}
        <div className="about-mission">
          <div className="mission-box">
            <h3>Our Mission</h3>
            <p>
              To deliver reliable and long-lasting plumbing solutions that
              support safe infrastructure and customer satisfaction.
            </p>
          </div>

          <div className="mission-box">
            <h3>Our Vision</h3>
            <p>
              To become a trusted regional leader in plumbing supplies through
              quality products, ethical practices, and strong partnerships.
            </p>
          </div>
        </div>

      </div>
    </section>
  );
};

export default About;
