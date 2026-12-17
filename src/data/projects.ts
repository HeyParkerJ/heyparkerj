// Each tag shows as a colored dot and a label, like the language line on a
// GitHub repo card. Colors follow GitHub's language colors where one exists.
export const tech = {
  typescript: { label: "TypeScript", color: "#3178c6" },
  javascript: { label: "JavaScript", color: "#f1e05a" },
  python: { label: "Python", color: "#3572a5" },
  go: { label: "Go", color: "#00add8" },
  java: { label: "Java", color: "#b07219" },
  css: { label: "CSS", color: "#663399" },
  html: { label: "HTML", color: "#e34c26" },
  shell: { label: "Shell", color: "#89e051" },
  emacs: { label: "Emacs Lisp", color: "#c065db" },
  zsh: { label: "Oh My Zsh", color: "#c5d5e4" },
  react: { label: "React", color: "#61dafb" },
  node: { label: "Node.js", color: "#5fa04e" },
  express: { label: "Express", color: "#a8a8a8" },
  mongo: { label: "MongoDB", color: "#47a248" },
  npm: { label: "npm", color: "#cb3837" },
  eslint: { label: "ESLint", color: "#4b32c3" },
  prettier: { label: "Prettier", color: "#f7b93e" },
  jest: { label: "Jest", color: "#c21325" },
  webpack: { label: "Webpack", color: "#8dd6f9" },
} as const;

export type TechKey = keyof typeof tech;

export type Project = {
  title: string;
  url: string;
  description: string;
  tech: TechKey[];
};

export type ProjectSection = {
  heading: string;
  projects: Project[];
};

export const sections: ProjectSection[] = [
  {
    heading: "Featured",
    projects: [
      {
        title: "Sleeper Data Pipeline",
        url: "https://github.com/HeyParkerJ/sleeper-data-pipeline",
        description:
          "Pulls fantasy football data from the Sleeper API into MongoDB so I can run queries for fun. A TypeScript rewrite of my original Python version, because I got sick of not having easy types.",
        tech: ["typescript", "node", "mongo"],
      },
      {
        title: "Dotfiles",
        url: "https://github.com/HeyParkerJ/dotfiles",
        description:
          "My personal dotfiles and scripts: Emacs and Vim config, terminal setup and shell aliases. Enables very quick setup of a new dev machine.",
        tech: ["emacs", "shell", "zsh"],
      },
      {
        title: "HeyParkerJ",
        url: "https://github.com/HeyParkerJ/heyparkerj",
        description:
          "This website! Originally built with Gatsby, now running on Next.js. Used to share a bit about me and display personal projects.",
        tech: ["javascript", "react", "typescript"],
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
        tech: ["python", "mongo"],
      },
      {
        title: "10guys1Cup Web",
        url: "https://github.com/HeyParkerJ/10guys1cup-web",
        description:
          "A simple website for my fantasy football league that displays league performance in a data table, powered by the FF Sleeper Scripts project.",
        tech: ["javascript", "react"],
      },
      {
        title: "FF Sleeper Scripts",
        url: "https://github.com/HeyParkerJ/ff-sleeper-scripts",
        description:
          "Node scripts that query the Sleeper API and aggregate data points for the 10Guys1Cup site. Superseded by the Sleeper Data Pipeline.",
        tech: ["node", "express"],
      },
      {
        title: "Dadbot",
        url: "https://github.com/HeyParkerJ/dadbot",
        description:
          "A Discord bot for my fantasy football league, written in Go, that keeps track of our bets and rule proposals. It replaced my earlier Slack bot after the league moved to Discord.",
        tech: ["go"],
      },
      {
        title: "Fantasy Power Rankings",
        url: "https://github.com/HeyParkerJ/Fantasy-Power-Rankings",
        description:
          "Now retired. A single page app and Express server where league managers voted in a weekly poll to rank each team.",
        tech: ["node", "javascript", "react", "express", "mongo"],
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
        tech: ["html", "css", "javascript"],
      },
      {
        title: "Macro Calculator",
        url: "https://github.com/HeyParkerJ/macro-calculator",
        description:
          "After getting tired of online macro calculators, I wrote my own in an org-mode scratchpad to practice Go, then broke it out into this repo.",
        tech: ["go"],
      },
      {
        title: "Melee Video Sort",
        url: "https://github.com/HeyParkerJ/summit_melee_video_sort",
        description:
          "A Reddit user said sorting a pile of Smash Summit replay files into folders would be a lot of work, \"unless someone is down to write a script for it!\" I wrote that script.",
        tech: ["node"],
      },
      {
        title: "Frontend Boilerplate",
        url: "https://github.com/HeyParkerJ/heyparkerj-frontend-boilerplate",
        description:
          "A minimal React, TypeScript and Webpack starter I wrote for when Create React App is more than I want.",
        tech: ["webpack", "typescript", "react", "eslint", "jest", "npm"],
      },
      {
        title: "Node.js Boilerplate",
        url: "https://github.com/HeyParkerJ/heyparkerj-nodejs-boilerplate",
        description: "My base boilerplate for firing up a Node.js project.",
        tech: ["node"],
      },
      {
        title: "Batch MegaDL",
        url: "https://github.com/HeyParkerJ/batch_megadl",
        description:
          "A simple bash script that downloads a text file list of mega.nz files with megatools.",
        tech: ["shell"],
      },
      {
        title: "Apartment Webscraper",
        url: "https://github.com/HeyParkerJ/apartment-webscraper",
        description:
          "Scraped the dynamic pricing of an apartment complex I was interested in, to see whether certain days or times were cheaper to sign a lease. My first Python project.",
        tech: ["python"],
      },
      {
        title: "React Cards Component",
        url: "https://github.com/HeyParkerJ/react-cards-component",
        description:
          "One of the first things I wrote in React: a simple Material Design-style card component.",
        tech: ["react"],
      },
      {
        title: "War (Card Game)",
        url: "https://github.com/HeyParkerJ/war",
        description: "A terminal-based Java implementation of the card game War.",
        tech: ["java"],
      },
    ],
  },
];
