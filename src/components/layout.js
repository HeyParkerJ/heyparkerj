import React from "react"
import Header from './header'
import * as styles from './layout.module.css'

const layout = ({ children }) => (
  <div className={styles.layout}>
    <Header />
    <main className={styles.content}>{children}</main>
    <footer className={styles.footer}>
      <a
        href="https://github.com/HeyParkerJ"
        target="_blank"
        rel="noreferrer"
        className={styles.footerLink}
      >
        GitHub
      </a>
      <a
        href="https://www.linkedin.com/in/parkerbjohnson/"
        target="_blank"
        rel="noreferrer"
        className={styles.footerLink}
      >
        LinkedIn
      </a>
    </footer>
  </div>
)

export default layout;
