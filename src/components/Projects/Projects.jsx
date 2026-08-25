import { useState } from "react";
import "./Projects.css";

function Projects() {
  const [filter, setFilter] = useState("all");

  const projects = [
    {
      id: 1,
      name: "Weather App",
      category: "web",
      image: "/weather.webp",
      description:
        "A weather application that provides real-time weather information for any location.",
      tech: ["React", "API"],
    },

    {
      id: 2,
      name: "Habit Tracker",
      category: "web",
      image: "/habit.jpg",
      description:
        "A simple application to track daily habits and tasks.",
      tech: ["React", "Firebase"],
    },

    {
      id: 3,
      name: "Inventory Management System",
      category: "web",
      image: "/ims.jpeg",
      description:
        "Helps businesses track, manage, and organize inventory, stock levels, sales, and products efficiently.",
      tech: ["React", "Node.js"],
    },
  ];

  const filteredProjects =
    filter === "all"
      ? projects
      : projects.filter(
          (project) => project.category === filter
        );

  return (
    <section id="projects" className="projects-section">
      <h2>My Projects</h2>

      <div className="filter-buttons">
        <button
          className={filter === "all" ? "active" : ""}
          onClick={() => setFilter("all")}
        >
          All
        </button>

        <button
          className={filter === "web" ? "active" : ""}
          onClick={() => setFilter("web")}
        >
          Web
        </button>
      </div>

      <div className="project-grid">
        {filteredProjects.map((project) => (
          <article className="project-card" key={project.id}>
            <img
              src={project.image}
              alt={project.name}
            />

            <div className="project-card-body">
              <h3>{project.name}</h3>

              <p>{project.description}</p>

              <div className="project-tag">
                {project.tech.map((technology) => (
                  <span className="tag" key={technology}>
                    {technology}
                  </span>
                ))}
              </div>

              <div className="project-links">
                <a href="#" className="btn btn-primary">
                  Live Demo
                </a>

                <a href="#" className="btn github-btn">
                  GitHub
                </a>
              </div>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}

export default Projects;