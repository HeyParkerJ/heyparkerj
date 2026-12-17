import React from "react";
import styles from "./Projects.module.css";
import { tech, type Project } from "@/data/projects";

// Octicons "repo" and "link-external" (MIT, github.com/primer/octicons)
const RepoIcon = () => (
  <svg
    className={styles.repoIcon}
    viewBox="0 0 16 16"
    width="16"
    height="16"
    aria-hidden="true"
  >
    <path d="M2 2.5A2.5 2.5 0 0 1 4.5 0h8.75a.75.75 0 0 1 .75.75v12.5a.75.75 0 0 1-.75.75h-2.5a.75.75 0 0 1 0-1.5h1.75v-2h-8a1 1 0 0 0-.714 1.7.75.75 0 1 1-1.072 1.05A2.495 2.495 0 0 1 2 11.5Zm10.5-1h-8a1 1 0 0 0-1 1v6.708A2.486 2.486 0 0 1 4.5 9h8ZM5 12.25a.25.25 0 0 1 .25-.25h3.5a.25.25 0 0 1 .25.25v3.25a.25.25 0 0 1-.4.2l-1.45-1.087a.249.249 0 0 0-.3 0L5.4 15.7a.25.25 0 0 1-.4-.2Z" />
  </svg>
);

const ExternalIcon = () => (
  <svg
    className={styles.externalIcon}
    viewBox="0 0 16 16"
    width="14"
    height="14"
    aria-hidden="true"
  >
    <path d="M3.75 2h3.5a.75.75 0 0 1 0 1.5h-3.5a.25.25 0 0 0-.25.25v8.5c0 .138.112.25.25.25h8.5a.25.25 0 0 0 .25-.25v-3.5a.75.75 0 0 1 1.5 0v3.5A1.75 1.75 0 0 1 12.25 14h-8.5A1.75 1.75 0 0 1 2 12.25v-8.5C2 2.784 2.784 2 3.75 2Zm6.854-1h4.146a.25.25 0 0 1 .25.25v4.146a.25.25 0 0 1-.427.177L13.03 4.03 9.28 7.78a.751.751 0 0 1-1.042-.018.751.751 0 0 1-.018-1.042l3.75-3.75-1.543-1.543A.25.25 0 0 1 10.604 1Z" />
  </svg>
);

const ProjectCard = ({ title, url, description, tech: tags }: Project) => (
  <li className={styles.card}>
    <div className={styles.cardHeader}>
      <RepoIcon />
      {/* The link stretches over the whole card, so the card is one tap target */}
      <a className={styles.title} href={url} target="_blank" rel="noreferrer">
        {title}
      </a>
      <ExternalIcon />
    </div>
    <p className={styles.description}>{description}</p>
    {tags.length > 0 ? (
      <ul className={styles.tags} aria-label="Built with">
        {tags.map((key) => (
          <li key={key} className={styles.tag}>
            <span
              className={styles.dot}
              style={{ backgroundColor: tech[key].color }}
              aria-hidden="true"
            />
            {tech[key].label}
          </li>
        ))}
      </ul>
    ) : null}
  </li>
);

export default ProjectCard;
