import React from "react";
import Layout from "../components/layout";
import Link from "next/link";

import * as styles from "./about.module.css";

const about = () => (
  <Layout>
    <h1 className={styles.header}>About</h1>
    <div className={styles.bodyText}>
      <p>
        I&apos;ve been building software for over a decade, from a Java and
        Spring cloud platform at State Farm, to reporting SPAs for teachers at
        NWEA, to my current role as a Senior Full Stack Engineer at Ibotta.
        Day to day I work in TypeScript, React, Next.js, and Node, with
        PostgreSQL, AWS, Terraform, and Datadog behind them.
      </p>
      <p>
        At Ibotta I lead and build internal and partner-facing tools: a pricing
        and product-list app that replaced a spreadsheet workflow, a campaign
        proposal tool for client partners, and a modernized frontend for the
        partner network portal. I also care about the engineering around the
        code. I introduced Playwright testing that spread across several teams,
        migrated feature flags to a vendor-neutral setup, and wrote a CI/CD
        health rubric for auditing how safely services can change. Before that
        I spent six years as a feature lead and Scrum Master, and I still enjoy
        mentoring and onboarding newer engineers.
      </p>
      <p>
        Outside the office, I&apos;ve tinkered with a small handful of{" "}
        <Link href="/projects" className={styles.link}>
          projects
        </Link>{" "}
        and had the pleasure of building a landing page for the late Arizona
        Barcade, Bonus Round.
      </p>
      <p>
        On a personal note, I stay very active, have been enjoying learning
        woodworking, play in a dedicated fantasy football league with my best
        friends (which drives a lot of ideas for projects), and I have two dogs!
      </p>
    </div>
  </Layout>
);

export default about;
