import React from "react";
import Link from "@docusaurus/Link";
import { FiArrowRight, FiGithub, FiMail } from "react-icons/fi";
import { ImNpm } from "react-icons/im";
import styles from "./styles.module.scss";

export default function AuthorInfo() {
  return (
    <section className={styles.profile}>
      <div className={styles.role}>Full-stack developer</div>
      <h1>
        Hi, I’m <span>Wuchuheng</span>.
      </h1>
      <p>
        I write about building, debugging, and shipping software. Here you’ll
        find my notes, open source projects, and favorite tools.
      </p>
      <div className={styles.actions}>
        <Link to="/docs/intro">
          Browse notes <FiArrowRight />
        </Link>
        <Link to="#projects">Projects</Link>
        <div className={styles.social}>
          <a href="https://github.com/wuchuheng" aria-label="GitHub">
            <FiGithub />
          </a>
          <a href="mailto:root@wuchuheng.com" aria-label="Email Wuchuheng">
            <FiMail />
          </a>
          <a href="https://www.npmjs.com/~wuchuheng" aria-label="npm">
            <ImNpm />
          </a>
        </div>
      </div>
    </section>
  );
}
