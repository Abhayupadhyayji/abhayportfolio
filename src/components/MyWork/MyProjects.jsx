
import "./MyProjects.css";
import myprojects_data from "../../assets/myprojects_data";

const MyProjects = () => {
  return (
    <div id="work" className="myprojects">
      <div className="myprojects-title">
        <h1>My Projects</h1>
        
      </div>
      <div className="myprojects-container">
        {myprojects_data.map((project, index) => {
          return (
            <div key={index} className="project-card">
              <img src={project.image} alt="" />
              <div className="project-overlay">
                <h3>{project.title}</h3>
                <p>{project.category}</p>
                <div className="project-links">
                  {project.github && (
                    <a href={project.github} target="_blank" rel="noreferrer">
                      GitHub
                    </a>
                  )}
                  {project.live && (
                    <a href={project.live} target="_blank" rel="noreferrer">
                      Live
                    </a>
                  )}
                </div>
              </div>

            </div>
          );
        })}
      </div>

    </div>
  );
};

export default MyProjects;