import React from "react";
import aboutImg from "../assets/about.jpg"; // replace with your image

function About() {
  return (
    <section className="about">
      <div className="about__inner">
        {/* Left side - Image */}
        <div className="about__image">
          <img src={aboutImg} alt="About us" />
        </div>

        {/* Right side - Content */}
        <div className="about__content">
          <h2 className="about__title">About Us</h2>
          <p className="about__text">
            Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do
            eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim
            ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut
            aliquip ex ea commodo consequat.
          </p>
          <p className="about__text">
            Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do
            eiusmod tempor incididunt ut labore et dolore magna aliqua.
          </p>

          <h3 className="about__subtitle">Why Choose Us?</h3>
          <ul className="about__list">
            <li>✔️ Lorem ipsum dolor</li>
            <li>✔️ Tempor incididunt</li>
            <li>✔️ Lorem ipsum dolor</li>
            <li>✔️ Incididunt ut labore</li>
            <li>✔️ Aliquip ex ea commodo</li>
            <li>✔️ Exercitation ullamco</li>
          </ul>
        </div>
      </div>
    </section>
  );
}

export default About;
