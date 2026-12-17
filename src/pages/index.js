import React from "react";
import Layout from "../components/layout";
import image from "./parker-github.jpg";
import Image from "next/image";

import * as styles from "./index.module.css";

const index = () => (
  <Layout>
    <div className={styles.bodyText}>
      <Image
        src={image}
        className={styles.image}
        alt="Portrait of Parker Johnson"
        priority
      />
      <p>
        <strong>My name is Parker Johnson, and I build software.</strong>{" "}
        I&apos;m a Senior Full Stack Engineer at{" "}
        <a
          href="https://ibotta.com/"
          target="_blank"
          rel="noreferrer"
          className={styles.link}
        >
          Ibotta
        </a>{" "}
        in Denver, where I build internal tools and partner-facing products with
        TypeScript, React, and Next.js. Lately that means turning
        spreadsheet-and-five-tools workflows into single, fast web apps, and
        setting up the testing and delivery practices that keep them safe to
        change.
      </p>
      <div className={styles.rest}>
        <p>
          I love creating things and solving problems, and I&apos;m deeply
          driven to habitually improve, deliver quickly, and learn continuously.
          I pride myself on communication and building trust.
        </p>
        <p>
          I&apos;m always looking for fun to have and stuff to build. If you
          want to work together,{" "}
          <a
            href="mailto:parkerjohnsonwebdev@gmail.com"
            className={styles.link}
          >
            shoot me an email!
          </a>
        </p>
      </div>
    </div>
  </Layout>
);

export default index;
