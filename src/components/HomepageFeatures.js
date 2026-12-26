import React, { useState } from "react";
import Link from "@docusaurus/Link";
import useBrokenLinks from "@docusaurus/useBrokenLinks";
import { usePluginData } from "@docusaurus/useGlobalData";
import {
  FiArrowRight,
  FiArrowUpRight,
  FiLayers,
  FiMonitor,
  FiSearch,
  FiServer,
} from "react-icons/fi";
import styles from "./HomepageFeatures.module.css";

const projects = [
  {
    repo: "electron-app-template",
    Icon: FiMonitor,
    description:
      "Build desktop apps with React and TypeScript, with hot reload and packaging built in.",
  },
  {
    repo: "ts-express-template",
    Icon: FiServer,
    description:
      "Start an Express API with TypeScript, ESLint, and hot reload already configured.",
  },
  {
    repo: "task_util_dart",
    Icon: FiLayers,
    description: "Manage concurrent tasks in Dart apps.",
  },
];

export default function HomepageFeatures() {
  useBrokenLinks().collectAnchor("projects");
  const groups = usePluginData("home-notes");
  const [topic, setTopic] = useState("All");
  return (
    <>
      <section className={styles.section}>
        <header>
          <h2>Recently updated</h2>
          <form action="/search/" role="search">
            <FiSearch aria-hidden="true" />
            <input
              name="q"
              type="search"
              aria-label="Search this site"
              placeholder="Search notes, tools, and posts"
              required
            />
          </form>
        </header>
        <div
          className={styles.filters}
          role="group"
          aria-label="Filter notes by topic"
        >
          {Object.keys(groups).map(
            (name) =>
              groups[name].length > 0 && (
                <button
                  key={name}
                  type="button"
                  aria-pressed={name === topic}
                  onClick={() => setTopic(name)}
                >
                  {name}
                </button>
              )
          )}
        </div>
        <div aria-live="polite">
          {groups[topic].map((note) => (
            <Link className={styles.row} key={note.path} to={note.path}>
              <span>{note.topic}</span>
              <strong
                lang={/\p{Script=Han}/u.test(note.title) ? "zh" : undefined}
              >
                {note.title}
              </strong>
              <time dateTime={note.date}>{note.date}</time>
              <FiArrowUpRight aria-hidden="true" />
            </Link>
          ))}
        </div>
        <Link className={styles.more} to="/docs/intro">
          All notes <FiArrowRight />
        </Link>
      </section>
      <section className={styles.section} id="projects">
        <header>
          <h2>Featured projects</h2>
          <Link className={styles.more} to="/docs/myLibraries">
            All projects <FiArrowRight />
          </Link>
        </header>
        <div className={styles.projects}>
          {projects.map(({ repo, description, Icon }) => (
            <a key={repo} href={`https://github.com/wuchuheng/${repo}`}>
              <Icon aria-hidden="true" />
              <FiArrowUpRight aria-hidden="true" />
              <h3>{repo}</h3>
              <p>{description}</p>
            </a>
          ))}
        </div>
      </section>
    </>
  );
}
