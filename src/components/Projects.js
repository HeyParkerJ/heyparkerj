import React from "react"
import * as styles from './Projects.module.css'
import ProjectItem from './ProjectItem';

const icons = {
  "react": "https://img.shields.io/badge/React-20232A?style=for-the-badge&logo=react&logoColor=61DAFB",
  "javascript": "https://img.shields.io/badge/JavaScript-323330?style=for-the-badge&logo=javascript&logoColor=F7DF1E",
  "python": "https://img.shields.io/badge/Python-3776AB?style=for-the-badge&logo=python&logoColor=white",
  "css": "https://img.shields.io/badge/CSS3-1572B6?style=for-the-badge&logo=css3&logoColor=white",
  "java": "https://img.shields.io/badge/Java-ED8B00?style=for-the-badge&logo=java&logoColor=white",
  "go": "https://img.shields.io/badge/Go-00ADD8?style=for-the-badge&logo=go&logoColor=white",
  "emacs": "https://img.shields.io/badge/Emacs-%237F5AB6.svg?&style=for-the-badge&logo=gnu-emacs&logoColor=white",
  "shell": "https://img.shields.io/badge/Shell_Script-121011?style=for-the-badge&logo=gnu-bash&logoColor=white",
  "node": "https://img.shields.io/badge/Node.js-339933?style=for-the-badge&logo=nodedotjs&logoColor=white",
  "express": "https://img.shields.io/badge/Express.js-000000?style=for-the-badge&logo=express&logoColor=white",
  "mongo": "https://img.shields.io/badge/MongoDB-4EA94B?style=for-the-badge&logo=mongodb&logoColor=white",
  "html": "https://img.shields.io/badge/HTML5-E34F26?style=for-the-badge&logo=html5&logoColor=white",
  "npm": "https://img.shields.io/badge/npm-CB3837?style=for-the-badge&logo=npm&logoColor=white",
  "eslint": "https://img.shields.io/badge/eslint-3A33D1?style=for-the-badge&logo=eslint&logoColor=white",
  "prettier": "https://img.shields.io/badge/prettier-1A2C34?style=for-the-badge&logo=prettier&logoColor=F7BA3E",
  "typescript": "https://img.shields.io/badge/TypeScript-007ACC?style=for-the-badge&logo=typescript&logoColor=white",
  "jest": "https://img.shields.io/badge/Jest-C21325?style=for-the-badge&logo=jest&logoColor=white",
  "webpack": "https://img.shields.io/badge/Webpack-8DD6F9?style=for-the-badge&logo=Webpack&logoColor=white",
  "zsh": "https://img.shields.io/badge/oh_my_zsh-1A2C34?style=for-the-badge&logo=ohmyzsh&logoColor=white",
}

const sections = [
  {
    heading: "Featured",
    projects: [
      {
        title: "Sleeper Data Pipeline",
        url: "https://github.com/HeyParkerJ/sleeper-data-pipeline",
        description:
          "Pulls fantasy football data from the Sleeper API into MongoDB so I can run queries for fun. A TypeScript rewrite of my original Python version, because I got sick of not having easy types.",
        icons: ["typescript", "node", "mongo"],
      },
      {
        title: "Dotfiles",
        url: "https://github.com/HeyParkerJ/dotfiles",
        description:
          "My personal dotfiles and scripts: Emacs and Vim config, terminal setup and shell aliases. Enables very quick setup of a new dev machine.",
        icons: ["emacs", "shell", "zsh"],
      },
      {
        title: "HeyParkerJ",
        url: "https://github.com/HeyParkerJ/heyparkerj",
        description:
          "This website! Originally built with Gatsby, now running on Next.js. Used to share a bit about me and display personal projects.",
        icons: ["javascript", "react", "typescript"],
      },
    ],
  },
  {
    heading: "Fantasy football",
    projects: [
      {
        title: "Sleeper Data Pypeline",
        url: "https://github.com/HeyParkerJ/sleeper-data-pypeline",
        description:
          "The original Python take on the Sleeper pipeline: an ETL-style CLI that loads league data into Mongo Atlas and answers questions about it.",
        icons: ["python", "mongo"],
      },
      {
        title: "10guys1Cup Web",
        url: "https://github.com/HeyParkerJ/10guys1cup-web",
        description:
          "A simple website for my fantasy football league that displays league performance in a data table, powered by the FF Sleeper Scripts project.",
        icons: ["javascript", "react"],
      },
      {
        title: "FF Sleeper Scripts",
        url: "https://github.com/HeyParkerJ/ff-sleeper-scripts",
        description:
          "Node scripts that query the Sleeper API and aggregate data points for the 10Guys1Cup site. Superseded by the Sleeper Data Pipeline.",
        icons: ["node", "express"],
      },
      {
        title: "Dadbot",
        url: "https://github.com/HeyParkerJ/dadbot",
        description:
          "A Discord bot for my fantasy football league, written in Go, that keeps track of our bets and rule proposals. It replaced my earlier Slack bot after the league moved to Discord.",
        icons: ["go"],
      },
      {
        title: "Fantasy Power Rankings",
        url: "https://github.com/HeyParkerJ/Fantasy-Power-Rankings",
        description:
          "Now retired. A single page app and Express server where league managers voted in a weekly poll to rank each team.",
        icons: ["node", "javascript", "react", "express", "mongo"],
      },
    ],
  },
  {
    heading: "Older stuff",
    projects: [
      {
        title: "Bonus Round Brochure Website",
        url: "https://github.com/HeyParkerJ/bonus-round-website",
        description:
          "A static website for the late Barcade Bonus Round in Phoenix, AZ. Dynamically fetched the beer list from TapHunter.",
        icons: ["html", "css", "javascript"],
      },
      {
        title: "Macro Calculator",
        url: "https://github.com/HeyParkerJ/macro-calculator",
        description:
          "After getting tired of online macro calculators, I wrote my own in an org-mode scratchpad to practice Go, then broke it out into this repo.",
        icons: ["go"],
      },
      {
        title: "Melee Video Sort",
        url: "https://github.com/HeyParkerJ/summit_melee_video_sort",
        description:
          "A Reddit user said sorting a pile of Smash Summit replay files into folders would be a lot of work, \"unless someone is down to write a script for it!\" I wrote that script.",
        icons: ["node"],
      },
      {
        title: "Frontend Boilerplate",
        url: "https://github.com/HeyParkerJ/heyparkerj-frontend-boilerplate",
        description:
          "A minimal React, TypeScript and Webpack starter I wrote for when Create React App is more than I want.",
        icons: ["webpack", "typescript", "react", "eslint", "jest", "npm"],
      },
      {
        title: "Node.js Boilerplate",
        url: "https://github.com/HeyParkerJ/heyparkerj-nodejs-boilerplate",
        description: "My base boilerplate for firing up a Node.js project.",
        icons: ["node"],
      },
      {
        title: "Batch MegaDL",
        url: "https://github.com/HeyParkerJ/batch_megadl",
        description:
          "A simple bash script that downloads a text file list of mega.nz files with megatools.",
        icons: ["shell"],
      },
      {
        title: "Apartment Webscraper",
        url: "https://github.com/HeyParkerJ/apartment-webscraper",
        description:
          "Scraped the dynamic pricing of an apartment complex I was interested in, to see whether certain days or times were cheaper to sign a lease. My first Python project.",
        icons: ["python"],
      },
      {
        title: "React Cards Component",
        url: "https://github.com/HeyParkerJ/react-cards-component",
        description:
          "One of the first things I wrote in React: a simple Material Design-style card component.",
        icons: ["react"],
      },
      {
        title: "War (Card Game)",
        url: "https://github.com/HeyParkerJ/war",
        description: "A terminal-based Java implementation of the card game War.",
        icons: ["java"],
      },
    ],
  },
];

const Projects = () => (
  <section>
    {sections.map((section) => (
      <div key={section.heading}>
        <h2 className={styles.sectionHeader}>{section.heading}</h2>
        <ul className={styles.items}>
          {section.projects.map((project, idx) => {
            const iconsForThisItem = project.icons
              ? project.icons.map((icon) => ({ url: icons[icon], name: icon }))
              : null;
            return (
              <React.Fragment key={project.title}>
                {idx > 0 ? <hr className={styles.divider} /> : null}
                <ProjectItem
                  url={project.url}
                  title={project.title}
                  description={project.description}
                  icons={iconsForThisItem}
                />
              </React.Fragment>
            );
          })}
        </ul>
      </div>
    ))}
  </section>
);

export default Projects;
