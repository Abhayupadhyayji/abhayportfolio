import React from "react";
import "./Footer.css";

const Footer = () => {
  return (
    <div className="footer">

      
      <p className="footer-tagline">
        Building modern web apps & innovative electronics solutions 🚀
      </p>

      <hr />

      
      <div className="footer-bottom">

        
        <p className="footer-bottom-left">
          © {new Date().getFullYear()} Abhay Upadhyay. All rights reserved.
        </p>

        
        <div className="footer-bottom-right">

          <p onClick={() => window.open("/terms")}>
            Terms of Service
          </p>

          <p onClick={() => window.open("/privacy")}>
            Privacy Policy
          </p>

          <p onClick={() => window.open("https://github.com/Abhayupadhyayji")}>
            GitHub
          </p>

          <p onClick={() => window.open("https://www.linkedin.com/in/abhay766")}>
            LinkedIn
          </p>

          <p onClick={() => window.open("https://drive.google.com/file/d/1qZZih06Xq3Z3PbqFP3x1ISNG9FqU1Jmq/view?usp=drivesdk")}>
            Resume
          </p>

          <p onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}>
            Back to Top ↑
          </p>

        </div>
      </div>
    </div>
  );
};

export default Footer;