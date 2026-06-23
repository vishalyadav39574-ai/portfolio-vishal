import "../styles/style.css";

function Projects() {
  return (
    <section id="projects" className="section">
      <h2>Projects</h2>

      <div className="card-container">

        <div className="project-card">
          <h3>Todo App</h3>
          <p>React todo app with local storage</p>
          <button>View</button>
        </div>

        <div className="project-card">
          <h3>Weather App</h3>
          <p>API based weather app</p>
          <button>View</button>
        </div>

        <div className="project-card">
          <h3>Calculator</h3>
          <p>Simple calculator using JS</p>
          <button>View</button>
        </div>

      </div>
    </section>
  );
}

export default Projects;