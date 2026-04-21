import React from "react";
import "./Hero.css";
import about_profile from "../../assets/about_profile.jpg";
import AnchorLink from "react-anchor-link-smooth-scroll";

const Hero = () => {
  return (
    <div id="home" className="hero">
      <img src={about_profile} alt="" />
      <h1>
        <span>Hi, I'm Abhay Upadhyay,</span> Electronics Engineer & Data Analyst.
      </h1>
      <p>
        Passionate about smart technologies and data-driven solutions. I build intelligent electronic systems and transform data into actionable insights to solve real-world problems.
      </p>
      <div className="hero-action">
        <div className="hero-connect">
          <AnchorLink className="anchor-link" offset={50} href="#contact">
            Connect with me{" "}
          </AnchorLink>
        </div>
        <div className="hero-resume">
          <a
            className="anchor-link"
            href="https://drive.google.com/file/d/1qZZih06Xq3Z3PbqFP3x1ISNG9FqU1Jmq/view?usp=drivesdk"
            target="_blank"
            rel="noopener noreferrer"
          >
            My Resume
          </a>
        </div>
      </div>
    </div>
  );
};

export default Hero;
