import React from "react";
import "./Experience.css";
import experience_data from "../../assets/experience_data";

const Experience = () => {
  return (
    <div id="experience" className="experience">

      <div className="experience-title">
        <h1>Experience & Certifications</h1>
      </div>

      <div className="experience-container">
        {experience_data.map((item, index) => {
          return (
            <div key={index} className="experience-card">

              <h3>{item.type}</h3>
              <h2>{item.title}</h2>
              <p>{item.org}</p>
              <span>{item.year}</span>

              {item.link && (
                <a href={item.link} target="_blank" rel="noreferrer">
                  View Certificate
                </a>
              )}

            </div>
          );
        })}
      </div>

    </div>
  );
};

export default Experience;