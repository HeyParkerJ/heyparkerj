import React from "react";
import styles from "./Projects.module.css";
import ProjectCard from "./ProjectCard";
import { sections } from "@/data/projects";

const Projects = () => (
  <section>
    {sections.map((section) => (
      <div key={section.heading} className={styles.section}>
        <h2 className={styles.sectionHeader}>
          {section.heading}
          <span className={styles.count}>{section.projects.length}</span>
        </h2>
        <ul className={styles.grid}>
          {section.projects.map((project) => (
            <ProjectCard key={project.url} {...project} />
          ))}
        </ul>
      </div>
    ))}
  </section>
);

export default Projects;
