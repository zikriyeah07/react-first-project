import React from "react";
import heroBg from "../assets/intro-bg.jpg"; // put your background image in src folder

function Hero() {
  return (
    <section
      className="hero"
      style={{ backgroundImage: `url(${heroBg})` }}
    >
      <div className="hero__overlay">
        <div className="hero__content">
          <h1 className="hero__title">
           We are a <br /> Landing Page
          </h1>
          <p className="hero__subtitle">
            Genzic helps you create beautiful, fast, and modern digital products
            with ease. Start your journey today!
          </p>
          <div className="hero__actions">
            <a href="#get" className="hero__btn hero__btn--primary">
              Learn More
            </a>
                      </div>
        </div>
      </div>
    </section>
  );
}

export default Hero;
